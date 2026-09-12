import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addVaccination, deleteVaccination, getVaccinations, updateVaccination } from '../../api/vaccinations';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Trash2, Edit3, Plus } from 'lucide-react';

const blank = { animal: '', vaccine: '', due_date: '', status: 'Scheduled' };

export const VaccinationsPage = () => {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState('');
  const [form, setForm] = useState(blank);
  const [editId, setEditId] = useState<number | null>(null);

  const query = useQuery(['vaccinations'], getVaccinations);
  const createItem = useMutation(addVaccination, { onSuccess: () => queryClient.invalidateQueries(['vaccinations']) });
  const updateItem = useMutation(({ id, payload }: any) => updateVaccination(id, payload), { onSuccess: () => { queryClient.invalidateQueries(['vaccinations']); setEditId(null); setForm(blank); } });
  const removeItem = useMutation(deleteVaccination, { onSuccess: () => queryClient.invalidateQueries(['vaccinations']) });

  const visible = (query.data || []).filter((item: any) => item.animal?.toLowerCase().includes(filter.toLowerCase()) || item.vaccine?.toLowerCase().includes(filter.toLowerCase()));

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const payload = { animal: form.animal, vaccine: form.vaccine, due_date: form.due_date, status: form.status };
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
          <p className="text-sm text-emerald-300">Vaccination management</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Animal health reminders</h1>
          <p className="mt-2 text-sm text-slate-400">Schedule vaccines and track due dates across herds.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Search vaccinations" className="max-w-sm" />
          <Button onClick={() => { setEditId(null); setForm(blank); }}>
            <Plus className="mr-2 h-4 w-4" /> New reminder
          </Button>
        </div>
      </div>
      <Card className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-400">Upcoming vaccinations</p>
              <h2 className="text-lg font-semibold text-white">Reminder board</h2>
            </div>
            <Badge variant="warning">{visible.length}</Badge>
          </div>
          {query.isLoading ? (
            <p className="text-slate-400">Loading records…</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-separate border-spacing-y-3 text-left text-sm">
                <thead>
                  <tr>
                    <th className="px-3 py-3 text-slate-400">Animal</th>
                    <th className="px-3 py-3 text-slate-400">Vaccine</th>
                    <th className="px-3 py-3 text-slate-400">Due date</th>
                    <th className="px-3 py-3 text-slate-400">Status</th>
                    <th className="px-3 py-3 text-slate-400">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((item: any) => (
                    <tr key={item.id} className="rounded-3xl border border-white/10 bg-slate-900/70">
                      <td className="px-3 py-4 text-slate-100">{item.animal}</td>
                      <td className="px-3 py-4 text-slate-300">{item.vaccine}</td>
                      <td className="px-3 py-4 text-slate-300">{item.due_date}</td>
                      <td className="px-3 py-4 text-slate-300"><Badge variant={item.status === 'Scheduled' ? 'warning' : 'success'}>{item.status}</Badge></td>
                      <td className="px-3 py-4 text-slate-300">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" type="button" onClick={() => { setEditId(item.id); setForm({ animal: item.animal, vaccine: item.vaccine, due_date: item.due_date, status: item.status }); }}>
                            <Edit3 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" type="button" onClick={async () => { if (window.confirm('Delete this reminder?')) await removeItem.mutateAsync(item.id); }}>
                            <Trash2 className="h-4 w-4 text-rose-400" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {visible.length === 0 ? <p className="text-sm text-slate-500">No vaccination reminders found.</p> : null}
            </div>
          )}
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-5">
          <h2 className="mb-4 text-lg font-semibold text-white">{editId ? 'Edit reminder' : 'Create reminder'}</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Animal</label>
              <Input value={form.animal} onChange={(event) => setForm({ ...form, animal: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Vaccine</label>
              <Input value={form.vaccine} onChange={(event) => setForm({ ...form, vaccine: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Due date</label>
              <Input type="date" value={form.due_date} onChange={(event) => setForm({ ...form, due_date: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Status</label>
              <select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20">
                <option>Scheduled</option>
                <option>Completed</option>
                <option>Missed</option>
              </select>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button type="submit" className="flex-1">{editId ? 'Save changes' : 'Create reminder'}</Button>
              <Button type="button" variant="ghost" onClick={() => { setEditId(null); setForm(blank); }}>Cancel</Button>
            </div>
          </form>
        </div>
      </Card>
    </div>
  );
};
