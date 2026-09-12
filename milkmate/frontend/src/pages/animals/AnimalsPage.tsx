import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addAnimal, deleteAnimal, getAnimals, updateAnimal } from '../../api/animals';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { Trash2, Edit3, Plus } from 'lucide-react';

interface AnimalForm {
  name: string;
  breed: string;
  age: string;
  status: string;
  tag: string;
}

const initialForm: AnimalForm = { name: '', breed: '', age: '', status: 'Healthy', tag: '' };

export const AnimalsPage = () => {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [form, setForm] = useState<AnimalForm>(initialForm);
  const [editId, setEditId] = useState<number | null>(null);

  const animalsQuery = useQuery(['animals'], getAnimals);
  const createAnimal = useMutation(addAnimal, {
    onSuccess: () => queryClient.invalidateQueries(['animals'])
  });
  const editAnimal = useMutation(({ id, payload }: { id: number; payload: any }) => updateAnimal(id, payload), {
    onSuccess: () => {
      queryClient.invalidateQueries(['animals']);
      setEditId(null);
      setForm(initialForm);
    }
  });
  const removeAnimal = useMutation(deleteAnimal, {
    onSuccess: () => queryClient.invalidateQueries(['animals'])
  });

  const animals = useMemo(() => {
    return (animalsQuery.data || []).filter((animal: any) =>
      animal.name?.toLowerCase().includes(search.toLowerCase()) || animal.breed?.toLowerCase().includes(search.toLowerCase()) || animal.tag?.toLowerCase().includes(search.toLowerCase())
    );
  }, [animalsQuery.data, search]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const payload = { name: form.name, breed: form.breed, age: Number(form.age), status: form.status, tag: form.tag };
    if (editId) {
      await editAnimal.mutateAsync({ id: editId, payload });
      return;
    }
    await createAnimal.mutateAsync(payload);
    setForm(initialForm);
  };

  const handleEdit = (item: any) => {
    setEditId(item.id);
    setForm({ name: item.name, breed: item.breed, age: String(item.age), status: item.status, tag: item.tag });
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Delete this animal record?')) return;
    await removeAnimal.mutateAsync(id);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm text-emerald-300">Animal Management</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Herd records</h1>
          <p className="mt-2 text-sm text-slate-400">Review and manage all animals in your dairy farm.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search animals" className="max-w-sm" />
          <Button type="button" onClick={() => { setEditId(null); setForm(initialForm); }}>
            <Plus className="mr-2 h-4 w-4" /> New Animal
          </Button>
        </div>
      </div>
      <Card className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-400">Manage animal list</p>
              <h2 className="text-lg font-semibold text-white">Animal inventory</h2>
            </div>
            <Badge variant="success">{animals.length} items</Badge>
          </div>
          {animalsQuery.isLoading ? (
            <p className="text-slate-400">Loading animals…</p>
          ) : (
            <div className="space-y-3 overflow-x-auto">
              <table className="w-full min-w-[640px] border-separate border-spacing-y-3 text-left text-sm">
                <thead>
                  <tr>
                    <th className="px-3 py-3 text-slate-400">Tag</th>
                    <th className="px-3 py-3 text-slate-400">Name</th>
                    <th className="px-3 py-3 text-slate-400">Breed</th>
                    <th className="px-3 py-3 text-slate-400">Age</th>
                    <th className="px-3 py-3 text-slate-400">Status</th>
                    <th className="px-3 py-3 text-slate-400">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {animals.map((animal: any) => (
                    <tr key={animal.id} className="rounded-3xl border border-white/10 bg-slate-900/70">
                      <td className="px-3 py-4 text-slate-100">{animal.tag}</td>
                      <td className="px-3 py-4 text-slate-100">{animal.name}</td>
                      <td className="px-3 py-4 text-slate-300">{animal.breed}</td>
                      <td className="px-3 py-4 text-slate-300">{animal.age}</td>
                      <td className="px-3 py-4 text-slate-300"><Badge variant={animal.status === 'Healthy' ? 'success' : 'warning'}>{animal.status}</Badge></td>
                      <td className="px-3 py-4 text-slate-300">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" type="button" onClick={() => handleEdit(animal)}>
                            <Edit3 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" type="button" onClick={() => handleDelete(animal.id)}>
                            <Trash2 className="h-4 w-4 text-rose-400" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {animals.length === 0 ? <p className="text-sm text-slate-500">No animal records found.</p> : null}
            </div>
          )}
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-5">
          <h2 className="mb-4 text-lg font-semibold text-white">{editId ? 'Edit animal' : 'Add new animal'}</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Animal name</label>
              <Input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Breed</label>
              <Input value={form.breed} onChange={(event) => setForm({ ...form, breed: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Tag</label>
              <Input value={form.tag} onChange={(event) => setForm({ ...form, tag: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Age</label>
              <Input type="number" min={0} value={form.age} onChange={(event) => setForm({ ...form, age: event.target.value })} required />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Status</label>
              <select
                value={form.status}
                onChange={(event) => setForm({ ...form, status: event.target.value })}
                className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
              >
                <option>Healthy</option>
                <option>Under observation</option>
                <option>Needs care</option>
              </select>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button type="submit" className="flex-1" disabled={createAnimal.isLoading || editAnimal.isLoading}>
                {editId ? 'Update animal' : 'Add animal'}
              </Button>
              <Button type="button" variant="ghost" onClick={() => { setEditId(null); setForm(initialForm); }}>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </Card>
    </div>
  );
};
