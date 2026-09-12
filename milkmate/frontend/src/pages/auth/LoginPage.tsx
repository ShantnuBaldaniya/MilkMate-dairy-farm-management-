import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginRequest } from '../../api/auth';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';

export const LoginPage = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = await loginRequest({ username, password });
      localStorage.setItem('milkmate_token', data.access);
      localStorage.setItem('milkmate_user', username);
      navigate('/dashboard');
    } catch (err) {
      setError('Unable to login. Check credentials and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-md w-full p-10">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-emerald-300">Welcome back</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Login to MilkMate</h1>
        <p className="mt-2 text-sm text-slate-400">Securely manage your dairy farm operations and analytics.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm text-slate-300">Username</label>
          <Input value={username} onChange={(event) => setUsername(event.target.value)} placeholder="farm.manager" required />
        </div>
        <div>
          <label className="mb-2 block text-sm text-slate-300">Password</label>
          <Input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="••••••••" required />
        </div>
        {error ? <p className="text-sm text-rose-400">{error}</p> : null}
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? 'Signing in…' : 'Sign In'}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-400">
        New to MilkMate?{' '}
        <Link to="/auth/register" className="text-emerald-300 underline-offset-4 hover:underline">
          Create account
        </Link>
      </p>
    </Card>
  );
};
