import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';

export const NotFoundPage = () => {
  return (
    <div className="grid min-h-[80vh] place-items-center text-center">
      <div className="max-w-xl rounded-[2rem] border border-white/10 bg-slate-900/80 p-12 shadow-glass">
        <p className="text-sm uppercase tracking-[0.4em] text-emerald-300">Page not found</p>
        <h1 className="mt-6 text-5xl font-semibold text-white">404</h1>
        <p className="mt-4 text-sm text-slate-400">The page you are looking for does not exist or has been moved.</p>
        <Link to="/dashboard">
          <Button className="mt-8">Go home</Button>
        </Link>
      </div>
    </div>
  );
};
