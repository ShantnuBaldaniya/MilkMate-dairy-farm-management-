import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addMilkPrice, deleteMilkPrice, getMilkPrices, updateMilkPrice } from '../../api/milkPrice';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Trash2, Edit3, Plus } from 'lucide-react';

const blank = { animal_type: '', price: '' };

export const MilkPricesPage = () => {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState('');
  const [form, setForm] = useState(blank);
  const [editId, setEditId] = useState<number | null>(null);

  const query = useQuery(['milkPrices'], getMilkPrices);
  const addItem = useMutation(addMilkPrice, { onSuccess: () => queryClient.invalidateQueries(['milkPrices']) });
  const updateItem = useMutation(({ id, payload }: any) => updateMilkPrice(id, payload), { onSuccess: () => { queryClient.invalidateQueries(['milkPrices']); setEditId(null); setForm(blank); } });
  const deleteItem = useMutation(deleteMilkPrice, { onSuccess: () => queryClient.invalidateQueries(['milkPrices']) });

  const visible = (query.data || []).filter((item: any) => item.animal_type?.toLowerCase().includes(filter.toLowerCase()));

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const payload = { animal_type: form.animal_type, price: Number(form.price) };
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
          <p className="text-sm text-emerald-300">Milk price management</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Rate cards</h1>
          <p className="mt-2 text-sm text-slate-400">Update and publish pricing for dairy types.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Search rate card" className="max-w-sm" />
          <Button onClick={() => { setEditId(null); setForm(blank); }}>
            <Plus className="mr-2 h-4 w-4" /> New price
          </Button>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-400">Price table</p>
              <h2 className="text-lg font-semibold text-white">Current milk rates</h2>
            </div>
            <Badge variant="success">{visible.length}</Badge>
          </div>
          {query.isLoading ? (
            <p className="text-slate-400">Loading prices…</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-separate border-spacing-y-3 text-left text-sm">
                <thead>
                  <tr>
                    <th className="px-3 py-3 text-slate-400">Animal type</th>
                    <th className="px-3 py-3 text-slate-400">Price</th>
                    <th className="px-3 py-3 text-slate-400">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((item: any) => (
                    <tr key={item.id} className="rounded-3xl border border-white/10 bg-slate-900/70">
                      <td className="px-3 py-4 text-slate-100">{item.animal_type}</td>
                      <td className="px-3 py-4 text-slate-100">$ {item.price}</td>
                      <td className="px-3 py-4 text-slate-300">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" type="button" onClick={() => { setEditId(item.id); setForm({ animal_type: item.animal_type, price: String(item.price) }); }}>
                            <Edit3 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" type="button" onClick={async () => { if (window.confirm('Delete price card?')) await deleteItem.mutateAsync(item.id); }}>
                            <Trash2 className="h-4 w-4 text-rose-400" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {visible.length === 0 ? <p className="mt-4 text-sm text-slate-500">No price cards configured.</p> : null}
            </div>
          )}
        </Card>
        <Card className="space-y-4">
          <h2 className="text-lg font-semibold text-white">{editId ? 'Edit price' : 'Add price'}</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Animal type</label>
              <Input value={form.animal_type} onChange={(event) => setForm({ ...form, animal_type: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Price per liter</label>
              <Input type="number" min={0} value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} required />
            </div>
            <Button type="submit" className="w-full">{editId ? 'Update price' : 'Publish price'}</Button>
          </form>
        </Card>
      </div>
    </div>
  );
};
