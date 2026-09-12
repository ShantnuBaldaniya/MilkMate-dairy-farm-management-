import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addMilkRecord, deleteMilkRecord, getMilkRecords, updateMilkRecord } from '../../api/milk';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Trash2, Edit3, Plus } from 'lucide-react';

const blank = { animal: '', session: 'Morning', liters: '', price: '', collection_date: '' };

export const MilkPage = () => {
  const queryClient = useQueryClient();
  const [view, setView] = useState<'Morning' | 'Evening'>('Morning');
  const [filter, setFilter] = useState('');
  const [form, setForm] = useState(blank);
  const [editId, setEditId] = useState<number | null>(null);

  const query = useQuery(['milkRecords'], getMilkRecords);
  const createItem = useMutation(addMilkRecord, { onSuccess: () => queryClient.invalidateQueries(['milkRecords']) });
  const updateItem = useMutation(({ id, payload }: any) => updateMilkRecord(id, payload), { onSuccess: () => { queryClient.invalidateQueries(['milkRecords']); setEditId(null); setForm(blank); } });
  const removeItem = useMutation(deleteMilkRecord, { onSuccess: () => queryClient.invalidateQueries(['milkRecords']) });

  const visible = (query.data || []).filter((item: any) => item.session === view && (item.animal?.toLowerCase().includes(filter.toLowerCase()) || String(item.liters).includes(filter))); 

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const payload = { animal: form.animal, session: form.session as 'Morning' | 'Evening', liters: Number(form.liters), price: Number(form.price), collection_date: form.collection_date };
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
          <p className="text-sm text-emerald-300">Milk Management</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Daily milk records</h1>
          <p className="mt-2 text-sm text-slate-400">Track morning and evening collections with easy analytics.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Search milk records" className="max-w-sm" />
          <Button onClick={() => { setEditId(null); setForm(blank); }}>
            <Plus className="mr-2 h-4 w-4" /> New record
          </Button>
        </div>
      </div>
      <Card className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2 rounded-3xl border border-white/10 bg-slate-900/80 p-2">
            {(['Morning', 'Evening'] as const).map((session) => (
              <button key={session} onClick={() => setView(session)} className={`rounded-2xl px-4 py-2 text-sm transition ${view === session ? 'bg-emerald-500 text-slate-950' : 'text-slate-300 hover:bg-white/5'}`}>
                {session}
              </button>
            ))}
          </div>
          <Badge variant="success">{visible.length} records</Badge>
        </div>
        {query.isLoading ? (
          <p className="text-slate-400">Loading milk records…</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-separate border-spacing-y-3 text-left text-sm">
              <thead>
                <tr>
                  <th className="px-3 py-3 text-slate-400">Animal</th>
                  <th className="px-3 py-3 text-slate-400">Liters</th>
                  <th className="px-3 py-3 text-slate-400">Price</th>
                  <th className="px-3 py-3 text-slate-400">Date</th>
                  <th className="px-3 py-3 text-slate-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((item: any) => (
                  <tr key={item.id} className="rounded-3xl border border-white/10 bg-slate-900/70">
                    <td className="px-3 py-4 text-slate-100">{item.animal}</td>
                    <td className="px-3 py-4 text-slate-100">{item.liters}</td>
                    <td className="px-3 py-4 text-slate-300">$ {item.price}</td>
                    <td className="px-3 py-4 text-slate-300">{item.collection_date}</td>
                    <td className="px-3 py-4 text-slate-300">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" type="button" onClick={() => { setEditId(item.id); setForm({ animal: item.animal, session: item.session, liters: String(item.liters), price: String(item.price), collection_date: item.collection_date }); }}>
                          <Edit3 className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" type="button" onClick={async () => { if (window.confirm('Delete this record?')) await removeItem.mutateAsync(item.id); }}>
                          <Trash2 className="h-4 w-4 text-rose-400" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {visible.length === 0 ? <p className="mt-4 text-sm text-slate-500">No milk records for this session.</p> : null}
          </div>
        )}
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-5">
          <h2 className="mb-4 text-lg font-semibold text-white">{editId ? 'Edit milk record' : 'Add milk record'}</h2>
          <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm text-slate-400">Animal</label>
              <Input value={form.animal} onChange={(event) => setForm({ ...form, animal: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Session</label>
              <select value={form.session} onChange={(event) => setForm({ ...form, session: event.target.value as 'Morning' | 'Evening' })} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20">
                <option>Morning</option>
                <option>Evening</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Liters</label>
              <Input type="number" min={0} value={form.liters} onChange={(event) => setForm({ ...form, liters: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Price per liter</label>
              <Input type="number" min={0} value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} required />
            </div>
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm text-slate-400">Collection date</label>
              <Input type="date" value={form.collection_date} onChange={(event) => setForm({ ...form, collection_date: event.target.value })} required />
            </div>
            <div className="md:col-span-2 flex flex-wrap gap-3">
              <Button type="submit" className="flex-1">{editId ? 'Update record' : 'Create record'}</Button>
              <Button type="button" variant="ghost" onClick={() => { setEditId(null); setForm(blank); }}>Cancel</Button>
            </div>
          </form>
        </div>
      </Card>
    </div>
  );
};
