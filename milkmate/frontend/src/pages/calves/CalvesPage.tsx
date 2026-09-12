import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addCalf, deleteCalf, getCalves, updateCalf } from '../../api/calves';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Trash2, Edit3, Plus } from 'lucide-react';

const blank = { name: '', age: '', mother: '', status: 'Healthy' };

export const CalvesPage = () => {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState('');
  const [form, setForm] = useState(blank);
  const [editId, setEditId] = useState<number | null>(null);

  const query = useQuery(['calves'], getCalves);
  const addItem = useMutation(addCalf, { onSuccess: () => queryClient.invalidateQueries(['calves']) });
  const updateItem = useMutation(({ id, payload }: any) => updateCalf(id, payload), { onSuccess: () => { queryClient.invalidateQueries(['calves']); setEditId(null); setForm(blank); } });
  const deleteItem = useMutation(deleteCalf, { onSuccess: () => queryClient.invalidateQueries(['calves']) });

  const visible = (query.data || []).filter((item: any) => item.name?.toLowerCase().includes(filter.toLowerCase()) || item.mother?.toLowerCase().includes(filter.toLowerCase()));

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const payload = { name: form.name, age: Number(form.age), mother: form.mother, status: form.status };
    if (editId) {
      await updateItem.mutateAsync({ id: editId, payload });
    } else {
      await addItem.mutateAsync(payload);
      setForm(blank);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm text-emerald-300">Calf Management</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Young herd records</h1>
          <p className="mt-2 text-sm text-slate-400">Track calves, transfers, and health status.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Search calves" className="max-w-sm" />
          <Button onClick={() => { setEditId(null); setForm(blank); }}>
            <Plus className="mr-2 h-4 w-4" /> New Calf
          </Button>
        </div>
      </div>
      <Card className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-400">Calf records table</p>
              <h2 className="text-lg font-semibold text-white">Calves inventory</h2>
            </div>
            <Badge variant="success">{visible.length}</Badge>
          </div>
          {query.isLoading ? (
            <p className="text-slate-400">Loading calves…</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-separate border-spacing-y-3 text-left text-sm">
                <thead>
                  <tr>
                    <th className="px-3 py-3 text-slate-400">Name</th>
                    <th className="px-3 py-3 text-slate-400">Mother</th>
                    <th className="px-3 py-3 text-slate-400">Age</th>
                    <th className="px-3 py-3 text-slate-400">Status</th>
                    <th className="px-3 py-3 text-slate-400">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((calf: any) => (
                    <tr key={calf.id} className="rounded-3xl border border-white/10 bg-slate-900/70">
                      <td className="px-3 py-4 text-slate-100">{calf.name}</td>
                      <td className="px-3 py-4 text-slate-300">{calf.mother}</td>
                      <td className="px-3 py-4 text-slate-300">{calf.age}</td>
                      <td className="px-3 py-4 text-slate-300"><Badge variant={calf.status === 'Healthy' ? 'success' : 'warning'}>{calf.status}</Badge></td>
                      <td className="px-3 py-4 text-slate-300">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" type="button" onClick={() => { setEditId(calf.id); setForm({ name: calf.name, age: String(calf.age), mother: calf.mother, status: calf.status }); }}>
                            <Edit3 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" type="button" onClick={async () => { if (window.confirm('Delete calf record?')) await deleteItem.mutateAsync(calf.id); }}>
                            <Trash2 className="h-4 w-4 text-rose-400" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {visible.length === 0 ? <p className="text-sm text-slate-500">No calf records match this search.</p> : null}
            </div>
          )}
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-5">
          <h2 className="mb-4 text-lg font-semibold text-white">{editId ? 'Edit calf' : 'Add calf record'}</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Name</label>
              <Input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Mother</label>
              <Input value={form.mother} onChange={(event) => setForm({ ...form, mother: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Age</label>
              <Input type="number" min={0} value={form.age} onChange={(event) => setForm({ ...form, age: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Health status</label>
              <select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20">
                <option>Healthy</option>
                <option>Under observation</option>
                <option>Needs care</option>
              </select>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button type="submit" className="flex-1">{editId ? 'Update record' : 'Save calf'}</Button>
              <Button type="button" variant="ghost" onClick={() => { setEditId(null); setForm(blank); }}>Cancel</Button>
            </div>
          </form>
        </div>
      </Card>
    </div>
  );
};
