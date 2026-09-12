import { Outlet } from 'react-router-dom';

export const AuthLayout = () => {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.18),_transparent_22%),radial-gradient(circle_at_top_right,_rgba(56,189,248,0.12),_transparent_18%),radial-gradient(circle_at_bottom_left,_rgba(168,85,247,0.08),_transparent_20%),#020617] p-6">
      <div className="mx-auto flex min-h-[90vh] max-w-5xl items-center justify-center rounded-[2.5rem] border border-white/10 bg-white/5 p-10 shadow-glass backdrop-blur-2xl">
        <Outlet />
      </div>
    </main>
  );
};
