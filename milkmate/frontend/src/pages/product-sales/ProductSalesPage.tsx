import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addProductSale, deleteProductSale, getProductSales, updateProductSale } from '../../api/sales';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Trash2, Edit3, Plus } from 'lucide-react';

const blank = { product: '', quantity: '', total: '', sold_at: '' };

export const ProductSalesPage = () => {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState('');
  const [form, setForm] = useState(blank);
  const [editId, setEditId] = useState<number | null>(null);

  const query = useQuery(['productSales'], getProductSales);
  const addItem = useMutation(addProductSale, { onSuccess: () => queryClient.invalidateQueries(['productSales']) });
  const updateItem = useMutation(({ id, payload }: any) => updateProductSale(id, payload), { onSuccess: () => { queryClient.invalidateQueries(['productSales']); setEditId(null); setForm(blank); } });
  const deleteItem = useMutation(deleteProductSale, { onSuccess: () => queryClient.invalidateQueries(['productSales']) });

  const visible = (query.data || []).filter((item: any) => item.product?.toLowerCase().includes(filter.toLowerCase()));

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const payload = { product: form.product, quantity: Number(form.quantity), total: Number(form.total), sold_at: form.sold_at };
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
          <p className="text-sm text-emerald-300">Product sales</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Sales history</h1>
          <p className="mt-2 text-sm text-slate-400">Monitor product orders and revenue trends.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Search sales" className="max-w-sm" />
          <Button onClick={() => { setEditId(null); setForm(blank); }}>
            <Plus className="mr-2 h-4 w-4" /> New sale
          </Button>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-400">Sales log</p>
              <h2 className="text-lg font-semibold text-white">Revenue chart</h2>
            </div>
            <Badge variant="success">{visible.length}</Badge>
          </div>
          {query.isLoading ? (
            <p className="text-slate-400">Loading sales…</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-separate border-spacing-y-3 text-left text-sm">
                <thead>
                  <tr>
                    <th className="px-3 py-3 text-slate-400">Product</th>
                    <th className="px-3 py-3 text-slate-400">Qty</th>
                    <th className="px-3 py-3 text-slate-400">Total</th>
                    <th className="px-3 py-3 text-slate-400">Date</th>
                    <th className="px-3 py-3 text-slate-400">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((item: any) => (
                    <tr key={item.id} className="rounded-3xl border border-white/10 bg-slate-900/70">
                      <td className="px-3 py-4 text-slate-100">{item.product}</td>
                      <td className="px-3 py-4 text-slate-100">{item.quantity}</td>
                      <td className="px-3 py-4 text-slate-300">$ {item.total}</td>
                      <td className="px-3 py-4 text-slate-300">{item.sold_at}</td>
                      <td className="px-3 py-4 text-slate-300">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" type="button" onClick={() => { setEditId(item.id); setForm({ product: item.product, quantity: String(item.quantity), total: String(item.total), sold_at: item.sold_at }); }}>
                            <Edit3 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" type="button" onClick={async () => { if (window.confirm('Delete this sale?')) await deleteItem.mutateAsync(item.id); }}>
                            <Trash2 className="h-4 w-4 text-rose-400" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {visible.length === 0 ? <p className="mt-4 text-sm text-slate-500">No product sales to show.</p> : null}
            </div>
          )}
        </Card>
        <Card className="space-y-4">
          <h2 className="text-lg font-semibold text-white">{editId ? 'Edit sale' : 'Add sale'}</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Product</label>
              <Input value={form.product} onChange={(event) => setForm({ ...form, product: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Quantity</label>
              <Input type="number" min={0} value={form.quantity} onChange={(event) => setForm({ ...form, quantity: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Total revenue</label>
              <Input type="number" min={0} value={form.total} onChange={(event) => setForm({ ...form, total: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Date</label>
              <Input type="date" value={form.sold_at} onChange={(event) => setForm({ ...form, sold_at: event.target.value })} required />
            </div>
            <Button type="submit" className="w-full">{editId ? 'Update sale' : 'Create sale'}</Button>
          </form>
        </Card>
      </div>
    </div>
  );
};
