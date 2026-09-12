import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addProduct, deleteProduct, getProducts, updateProduct } from '../../api/products';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Trash2, Edit3, Plus } from 'lucide-react';

const blank = { name: '', sku: '', stock: '', price: '' };

export const ProductsPage = () => {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState('');
  const [form, setForm] = useState(blank);
  const [editId, setEditId] = useState<number | null>(null);

  const query = useQuery(['products'], getProducts);
  const addItem = useMutation(addProduct, { onSuccess: () => queryClient.invalidateQueries(['products']) });
  const updateItem = useMutation(({ id, payload }: any) => updateProduct(id, payload), { onSuccess: () => { queryClient.invalidateQueries(['products']); setEditId(null); setForm(blank); } });
  const deleteItem = useMutation(deleteProduct, { onSuccess: () => queryClient.invalidateQueries(['products']) });

  const visible = (query.data || []).filter((item: any) => item.name?.toLowerCase().includes(filter.toLowerCase()) || item.sku?.toLowerCase().includes(filter.toLowerCase()));

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const payload = { name: form.name, sku: form.sku, stock: Number(form.stock), price: Number(form.price) };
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
          <p className="text-sm text-emerald-300">Product management</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Inventory & catalog</h1>
          <p className="mt-2 text-sm text-slate-400">Manage finished goods, stocks, and sales-ready feeds.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Search products" className="max-w-sm" />
          <Button onClick={() => { setEditId(null); setForm(blank); }}>
            <Plus className="mr-2 h-4 w-4" /> New product
          </Button>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-400">Product catalog</p>
              <h2 className="text-lg font-semibold text-white">Live inventory</h2>
            </div>
            <Badge variant="success">{visible.length}</Badge>
          </div>
          {query.isLoading ? (
            <p className="text-slate-400">Loading products…</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-separate border-spacing-y-3 text-left text-sm">
                <thead>
                  <tr>
                    <th className="px-3 py-3 text-slate-400">Name</th>
                    <th className="px-3 py-3 text-slate-400">SKU</th>
                    <th className="px-3 py-3 text-slate-400">Stock</th>
                    <th className="px-3 py-3 text-slate-400">Price</th>
                    <th className="px-3 py-3 text-slate-400">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((item: any) => (
                    <tr key={item.id} className="rounded-3xl border border-white/10 bg-slate-900/70">
                      <td className="px-3 py-4 text-slate-100">{item.name}</td>
                      <td className="px-3 py-4 text-slate-300">{item.sku}</td>
                      <td className="px-3 py-4 text-slate-100">{item.stock}</td>
                      <td className="px-3 py-4 text-slate-300">$ {item.price}</td>
                      <td className="px-3 py-4 text-slate-300">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" type="button" onClick={() => { setEditId(item.id); setForm({ name: item.name, sku: item.sku, stock: String(item.stock), price: String(item.price) }); }}>
                            <Edit3 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" type="button" onClick={async () => { if (window.confirm('Delete product?')) await deleteItem.mutateAsync(item.id); }}>
                            <Trash2 className="h-4 w-4 text-rose-400" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {visible.length === 0 ? <p className="mt-4 text-sm text-slate-500">No products found.</p> : null}
            </div>
          )}
        </Card>
        <Card className="space-y-4">
          <h2 className="text-lg font-semibold text-white">{editId ? 'Edit product' : 'Add product'}</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Name</label>
              <Input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">SKU</label>
              <Input value={form.sku} onChange={(event) => setForm({ ...form, sku: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Stock</label>
              <Input type="number" min={0} value={form.stock} onChange={(event) => setForm({ ...form, stock: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Price</label>
              <Input type="number" min={0} value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} required />
            </div>
            <Button type="submit" className="w-full">{editId ? 'Update product' : 'Create product'}</Button>
          </form>
        </Card>
      </div>
    </div>
  );
};
