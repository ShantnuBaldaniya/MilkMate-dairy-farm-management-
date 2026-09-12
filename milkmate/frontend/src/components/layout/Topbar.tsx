import { Bell, Search, LogOut, SunMoon } from 'lucide-react';
import { useState } from 'react';

interface TopbarProps {
  onMenuToggle: () => void;
}

export const Topbar = ({ onMenuToggle }: TopbarProps) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const username = localStorage.getItem('milkmate_user') || 'Farm Manager';

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl px-4 py-4 shadow-sm md:px-8">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button onClick={onMenuToggle} className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-slate-900/80 text-slate-100 md:hidden">
            <Search className="h-5 w-5" />
          </button>
          <div className="relative hidden items-center gap-3 rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-300 md:flex">
            <Search className="h-4 w-4 text-slate-400" />
            <input className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500" placeholder="Search farm records..." />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-slate-900/80 text-slate-100 hover:bg-slate-800">
            <Bell className="h-5 w-5" />
          </button>
          <button className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-slate-900/80 text-slate-100 hover:bg-slate-800">
            <SunMoon className="h-5 w-5" />
          </button>
          <div className="relative">
            <button onClick={() => setProfileOpen((value) => !value)} className="inline-flex items-center gap-3 rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 transition hover:bg-slate-800">
              <span className="h-9 w-9 rounded-full bg-emerald-500/20 text-emerald-300 grid place-items-center">M</span>
              <span>{username}</span>
            </button>
            {profileOpen ? (
              <div className="absolute right-0 mt-3 w-52 rounded-3xl border border-white/10 bg-slate-950/95 p-3 shadow-glass backdrop-blur-xl">
                <button
                  onClick={() => {
                    localStorage.removeItem('milkmate_token');
                    localStorage.removeItem('milkmate_user');
                    window.location.href = '/auth/login';
                  }}
                  className="inline-flex w-full items-center gap-2 rounded-2xl bg-white/5 px-3 py-2 text-sm text-slate-100 transition hover:bg-white/10"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
};
