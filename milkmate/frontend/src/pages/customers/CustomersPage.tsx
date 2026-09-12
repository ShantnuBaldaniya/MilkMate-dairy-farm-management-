import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addCustomer, deleteCustomer, getCustomers, updateCustomer } from '../../api/customers';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Trash2, Edit3, Plus } from 'lucide-react';

const blank = { name: '', phone: '', address: '', email: '' };

export const CustomersPage = () => {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState('');
  const [form, setForm] = useState(blank);
  const [editId, setEditId] = useState<number | null>(null);

  const query = useQuery(['customers'], getCustomers);
  const createItem = useMutation(addCustomer, { onSuccess: () => queryClient.invalidateQueries(['customers']) });
  const updateItem = useMutation(({ id, payload }: any) => updateCustomer(id, payload), { onSuccess: () => { queryClient.invalidateQueries(['customers']); setEditId(null); setForm(blank); } });
  const removeItem = useMutation(deleteCustomer, { onSuccess: () => queryClient.invalidateQueries(['customers']) });

  const visible = (query.data || []).filter((item: any) => item.name?.toLowerCase().includes(filter.toLowerCase()) || item.phone?.includes(filter));

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const payload = { name: form.name, phone: form.phone, address: form.address, email: form.email };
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
          <p className="text-sm text-emerald-300">Customer management</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Client directory</h1>
          <p className="mt-2 text-sm text-slate-400">Create customer profiles and review payment histories.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Search customers" className="max-w-sm" />
          <Button onClick={() => { setEditId(null); setForm(blank); }}>
            <Plus className="mr-2 h-4 w-4" /> New customer
          </Button>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-400">Customer list</p>
              <h2 className="text-lg font-semibold text-white">Client profiles</h2>
            </div>
            <Badge variant="success">{visible.length}</Badge>
          </div>
          {query.isLoading ? (
            <p className="text-slate-400">Loading customers…</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] border-separate border-spacing-y-3 text-left text-sm">
                <thead>
                  <tr>
                    <th className="px-3 py-3 text-slate-400">Name</th>
                    <th className="px-3 py-3 text-slate-400">Phone</th>
                    <th className="px-3 py-3 text-slate-400">Email</th>
                    <th className="px-3 py-3 text-slate-400">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((item: any) => (
                    <tr key={item.id} className="rounded-3xl border border-white/10 bg-slate-900/70">
                      <td className="px-3 py-4 text-slate-100">{item.name}</td>
                      <td className="px-3 py-4 text-slate-300">{item.phone}</td>
                      <td className="px-3 py-4 text-slate-300">{item.email}</td>
                      <td className="px-3 py-4 text-slate-300">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" type="button" onClick={() => { setEditId(item.id); setForm({ name: item.name, phone: item.phone, address: item.address, email: item.email }); }}>
                            <Edit3 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" type="button" onClick={async () => { if (window.confirm('Delete customer?')) await removeItem.mutateAsync(item.id); }}>
                            <Trash2 className="h-4 w-4 text-rose-400" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {visible.length === 0 ? <p className="mt-4 text-sm text-slate-500">No customers found.</p> : null}
            </div>
          )}
        </Card>
        <Card className="space-y-4">
          <h2 className="text-lg font-semibold text-white">{editId ? 'Edit customer' : 'Add customer'}</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Name</label>
              <Input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Phone</label>
              <Input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Email</label>
              <Input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Address</label>
              <Input value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} required />
            </div>
            <div className="flex flex-wrap gap-3">
              <Button type="submit" className="flex-1">{editId ? 'Update customer' : 'Save customer'}</Button>
              <Button type="button" variant="ghost" onClick={() => { setEditId(null); setForm(blank); }}>Cancel</Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};
