import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerRequest } from '../../api/auth';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';

export const RegisterPage = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      await registerRequest({ username, email, password });
      navigate('/auth/login');
    } catch (err) {
      setError('Registration failed. Please verify your details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-md w-full p-10">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-emerald-300">Join MilkMate</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Create your farm account</h1>
        <p className="mt-2 text-sm text-slate-400">Sign up now and access premium dairy farm planning tools.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm text-slate-300">Username</label>
          <Input value={username} onChange={(event) => setUsername(event.target.value)} placeholder="farm.manager" required />
        </div>
        <div>
          <label className="mb-2 block text-sm text-slate-300">Email address</label>
          <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="hello@milkmate.com" required />
        </div>
        <div>
          <label className="mb-2 block text-sm text-slate-300">Password</label>
          <Input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Strong password" required />
        </div>
        {error ? <p className="text-sm text-rose-400">{error}</p> : null}
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? 'Creating account…' : 'Register'}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-400">
        Already have an account?{' '}
        <Link to="/auth/login" className="text-emerald-300 underline-offset-4 hover:underline">
          Sign in
        </Link>
      </p>
    </Card>
  );
};
