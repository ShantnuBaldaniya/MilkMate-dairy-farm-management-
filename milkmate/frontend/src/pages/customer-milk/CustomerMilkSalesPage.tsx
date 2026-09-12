import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addCustomerMilkSale, getCustomerMilkSales } from '../../api/sales';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Plus } from 'lucide-react';

const blank = { customer: '', liters: '', price_per_liter: '', sold_at: '' };

export const CustomerMilkSalesPage = () => {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState('');
  const [form, setForm] = useState(blank);

  const query = useQuery(['customerMilkSales'], getCustomerMilkSales);
  const addItem = useMutation(addCustomerMilkSale, { onSuccess: () => { queryClient.invalidateQueries(['customerMilkSales']); setForm(blank); } });

  const visible = (query.data || []).filter((item: any) => item.customer?.toLowerCase().includes(filter.toLowerCase()));

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await addItem.mutateAsync({ customer: form.customer, liters: Number(form.liters), price_per_liter: Number(form.price_per_liter), sold_at: form.sold_at });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm text-emerald-300">Customer milk sales</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Daily buyer ledger</h1>
          <p className="mt-2 text-sm text-slate-400">Capture customer milk transactions and invoice details.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Filter customers" className="max-w-sm" />
          <Button onClick={() => setForm(blank)}>
            <Plus className="mr-2 h-4 w-4" /> New sale
          </Button>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-400">Liquid sales</p>
              <h2 className="text-lg font-semibold text-white">Customer invoices</h2>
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
                    <th className="px-3 py-3 text-slate-400">Customer</th>
                    <th className="px-3 py-3 text-slate-400">Liters</th>
                    <th className="px-3 py-3 text-slate-400">Rate</th>
                    <th className="px-3 py-3 text-slate-400">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((item: any) => (
                    <tr key={item.id} className="rounded-3xl border border-white/10 bg-slate-900/70">
                      <td className="px-3 py-4 text-slate-100">{item.customer}</td>
                      <td className="px-3 py-4 text-slate-100">{item.liters}</td>
                      <td className="px-3 py-4 text-slate-300">$ {item.price_per_liter}</td>
                      <td className="px-3 py-4 text-slate-300">{item.sold_at}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {visible.length === 0 ? <p className="mt-4 text-sm text-slate-500">No sales entries yet.</p> : null}
            </div>
          )}
        </Card>
        <Card className="space-y-4">
          <h2 className="text-lg font-semibold text-white">Log sale</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Customer</label>
              <Input value={form.customer} onChange={(event) => setForm({ ...form, customer: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Liters</label>
              <Input type="number" min={0} value={form.liters} onChange={(event) => setForm({ ...form, liters: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Price per liter</label>
              <Input type="number" min={0} value={form.price_per_liter} onChange={(event) => setForm({ ...form, price_per_liter: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Sold at</label>
              <Input type="date" value={form.sold_at} onChange={(event) => setForm({ ...form, sold_at: event.target.value })} required />
            </div>
            <Button type="submit" className="w-full">Record sale</Button>
          </form>
        </Card>
      </div>
    </div>
  );
};
