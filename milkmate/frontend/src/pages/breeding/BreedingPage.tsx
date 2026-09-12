import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addBreeding, deleteBreeding, getBreedings, updateBreeding } from '../../api/breeding';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Trash2, Edit3, Plus } from 'lucide-react';

const blank = { mother: '', partner: '', status: 'Pregnant', expected_calving: '' };

export const BreedingPage = () => {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState('');
  const [form, setForm] = useState(blank);
  const [editId, setEditId] = useState<number | null>(null);

  const query = useQuery(['breeding'], getBreedings);
  const createItem = useMutation(addBreeding, { onSuccess: () => queryClient.invalidateQueries(['breeding']) });
  const updateItem = useMutation(({ id, payload }: any) => updateBreeding(id, payload), { onSuccess: () => { queryClient.invalidateQueries(['breeding']); setEditId(null); setForm(blank); } });
  const removeItem = useMutation(deleteBreeding, { onSuccess: () => queryClient.invalidateQueries(['breeding']) });

  const visible = (query.data || []).filter((item: any) => item.mother?.toLowerCase().includes(filter.toLowerCase()) || item.partner?.toLowerCase().includes(filter.toLowerCase()));

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const payload = { mother: form.mother, partner: form.partner, status: form.status, expected_calving: form.expected_calving };
    if (editId) {
      await updateItem.mutateAsync({ id: editId, payload });
    } else {
      await createItem.mutateAsync(payload);
      setForm(blank);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm text-emerald-300">Breeding Management</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Pregnancy monitoring</h1>
          <p className="mt-2 text-sm text-slate-400">Track expected calving dates and breeding outcomes.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Search breeding" className="max-w-sm" />
          <Button onClick={() => { setEditId(null); setForm(blank); }}>
            <Plus className="mr-2 h-4 w-4" /> New breeding
          </Button>
        </div>
      </div>
      <Card className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-400">Pregnancy records</p>
              <h2 className="text-lg font-semibold text-white">Breeding timeline</h2>
            </div>
            <Badge variant="success">{visible.length}</Badge>
          </div>
          {query.isLoading ? (
            <p className="text-slate-400">Loading breeding data…</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-separate border-spacing-y-3 text-left text-sm">
                <thead>
                  <tr>
                    <th className="px-3 py-3 text-slate-400">Mother</th>
                    <th className="px-3 py-3 text-slate-400">Partner</th>
                    <th className="px-3 py-3 text-slate-400">Calving</th>
                    <th className="px-3 py-3 text-slate-400">Status</th>
                    <th className="px-3 py-3 text-slate-400">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((item: any) => (
                    <tr key={item.id} className="rounded-3xl border border-white/10 bg-slate-900/70">
                      <td className="px-3 py-4 text-slate-100">{item.mother}</td>
                      <td className="px-3 py-4 text-slate-300">{item.partner}</td>
                      <td className="px-3 py-4 text-slate-300">{item.expected_calving}</td>
                      <td className="px-3 py-4 text-slate-300"><Badge variant={item.status === 'Pregnant' ? 'success' : 'warning'}>{item.status}</Badge></td>
                      <td className="px-3 py-4 text-slate-300">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" type="button" onClick={() => { setEditId(item.id); setForm({ mother: item.mother, partner: item.partner, status: item.status, expected_calving: item.expected_calving }); }}>
                            <Edit3 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" type="button" onClick={async () => { if (window.confirm('Delete breeding record?')) await removeItem.mutateAsync(item.id); }}>
                            <Trash2 className="h-4 w-4 text-rose-400" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {visible.length === 0 ? <p className="text-sm text-slate-500">No entries found.</p> : null}
            </div>
          )}
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-5">
          <h2 className="mb-4 text-lg font-semibold text-white">{editId ? 'Edit breeding' : 'Add breeding record'}</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Mother animal</label>
              <Input value={form.mother} onChange={(event) => setForm({ ...form, mother: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Partner</label>
              <Input value={form.partner} onChange={(event) => setForm({ ...form, partner: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Expected calving</label>
              <Input type="date" value={form.expected_calving} onChange={(event) => setForm({ ...form, expected_calving: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Status</label>
              <select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20">
                <option>Pregnant</option>
                <option>Confirmed</option>
                <option>Delayed</option>
              </select>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button type="submit" className="flex-1">{editId ? 'Update record' : 'Save record'}</Button>
              <Button type="button" variant="ghost" onClick={() => { setEditId(null); setForm(blank); }}>Cancel</Button>
            </div>
          </form>
        </div>
      </Card>
    </div>
  );
};
