import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addExpense, addExpenseCategory, deleteExpense, getExpenseCategories, getExpenses, updateExpense } from '../../api/expenses';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Trash2, Plus, Edit3 } from 'lucide-react';

const blank = { category: '', amount: '', date: '', description: '' };
const categoryBlank = { name: '', description: '' };

export const ExpensesPage = () => {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState('');
  const [form, setForm] = useState(blank);
  const [category, setCategory] = useState(categoryBlank);
  const [editId, setEditId] = useState<number | null>(null);

  const expensesQuery = useQuery(['expenses'], getExpenses);
  const categoriesQuery = useQuery(['expenseCategories'], getExpenseCategories);
  const addItem = useMutation(addExpense, { onSuccess: () => queryClient.invalidateQueries(['expenses']) });
  const updateItem = useMutation(({ id, payload }: any) => updateExpense(id, payload), { onSuccess: () => { queryClient.invalidateQueries(['expenses']); setEditId(null); setForm(blank); } });
  const deleteItem = useMutation(deleteExpense, { onSuccess: () => queryClient.invalidateQueries(['expenses']) });
  const addCategory = useMutation(addExpenseCategory, { onSuccess: () => { queryClient.invalidateQueries(['expenseCategories']); setCategory(categoryBlank); } });

  const visible = (expensesQuery.data || []).filter((item: any) => item.description?.toLowerCase().includes(filter.toLowerCase()) || String(item.amount).includes(filter));

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const payload = { category: Number(form.category), amount: Number(form.amount), date: form.date, description: form.description };
    if (editId) {
      await updateItem.mutateAsync({ id: editId, payload });
    } else {
      await addItem.mutateAsync(payload);
      setForm(blank);
    }
  };

  const handleCategory = async (event: React.FormEvent) => {
    event.preventDefault();
    await addCategory.mutateAsync({ name: category.name, description: category.description });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm text-emerald-300">Expense management</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Operational costs</h1>
          <p className="mt-2 text-sm text-slate-400">Control categories, track spending, and forecast farm expenses.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Search expenses" className="max-w-sm" />
          <Button onClick={() => { setEditId(null); setForm(blank); }}>
            <Plus className="mr-2 h-4 w-4" /> New expense
          </Button>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <Card>
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-400">Expense ledger</p>
              <h2 className="text-lg font-semibold text-white">Cost tracker</h2>
            </div>
            <Badge variant="success">{visible.length}</Badge>
          </div>
          {expensesQuery.isLoading ? (
            <p className="text-slate-400">Loading expenses…</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-separate border-spacing-y-3 text-left text-sm">
                <thead>
                  <tr>
                    <th className="px-3 py-3 text-slate-400">Desc</th>
                    <th className="px-3 py-3 text-slate-400">Category</th>
                    <th className="px-3 py-3 text-slate-400">Amount</th>
                    <th className="px-3 py-3 text-slate-400">Date</th>
                    <th className="px-3 py-3 text-slate-400">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((item: any) => (
                    <tr key={item.id} className="rounded-3xl border border-white/10 bg-slate-900/70">
                      <td className="px-3 py-4 text-slate-100">{item.description}</td>
                      <td className="px-3 py-4 text-slate-300">{item.category_name || item.category}</td>
                      <td className="px-3 py-4 text-slate-100">$ {item.amount}</td>
                      <td className="px-3 py-4 text-slate-300">{item.date}</td>
                      <td className="px-3 py-4 text-slate-300">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" type="button" onClick={() => { setEditId(item.id); setForm({ category: String(item.category), amount: String(item.amount), date: item.date, description: item.description }); }}>
                            <Edit3 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" type="button" onClick={async () => { if (window.confirm('Delete expense?')) await deleteItem.mutateAsync(item.id); }}>
                            <Trash2 className="h-4 w-4 text-rose-400" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {visible.length === 0 ? <p className="mt-4 text-sm text-slate-500">No expenses found.</p> : null}
            </div>
          )}
        </Card>
        <Card className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-white">Expense details</h2>
            <p className="mt-2 text-sm text-slate-400">Add expenses and manage categories in one place.</p>
          </div>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Category</label>
              <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20" required>
                <option value="">Pick category</option>
                {(categoriesQuery.data || []).map((cat: any) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Amount</label>
              <Input type="number" min={0} value={form.amount} onChange={(event) => setForm({ ...form, amount: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Date</label>
              <Input type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Description</label>
              <Input value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} required />
            </div>
            <div className="flex flex-wrap gap-3">
              <Button type="submit" className="flex-1">{editId ? 'Update expense' : 'Record expense'}</Button>
              <Button type="button" variant="ghost" onClick={() => { setEditId(null); setForm(blank); }}>Cancel</Button>
            </div>
          </form>
          <form className="space-y-4" onSubmit={handleCategory}>
            <div>
              <h3 className="text-sm font-semibold text-white">Add category</h3>
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Category name</label>
              <Input value={category.name} onChange={(event) => setCategory({ ...category, name: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Description</label>
              <Input value={category.description} onChange={(event) => setCategory({ ...category, description: event.target.value })} />
            </div>
            <Button type="submit" variant="secondary" className="w-full">Create category</Button>
          </form>
        </Card>
      </div>
    </div>
  );
};
