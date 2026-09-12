import { Link, useLocation } from 'react-router-dom';
import { Menu, Layers, Activity, HeartPulse, Droplet, DollarSign, Users, ShoppingBag, FileText, Settings, Bell } from 'lucide-react';

const navigation = [
  { label: 'Dashboard', path: '/dashboard', icon: Activity },
  { label: 'Animals', path: '/animals', icon: Layers },
  { label: 'Calf Records', path: '/calves', icon: Users },
  { label: 'Breeding', path: '/breeding', icon: HeartPulse },
  { label: 'Vaccinations', path: '/vaccinations', icon: Droplet },
  { label: 'Milk Records', path: '/milk', icon: Activity },
  { label: 'Expenses', path: '/expenses', icon: DollarSign },
  { label: 'Customers', path: '/customers', icon: Users },
  { label: 'Customer Milk Sales', path: '/customer-milk', icon: ShoppingBag },
  { label: 'Milk Prices', path: '/milk-prices', icon: Layers },
  { label: 'Products', path: '/products', icon: ShoppingBag },
  { label: 'Product Sales', path: '/product-sales', icon: DollarSign },
  { label: 'Reports', path: '/reports', icon: FileText },
  { label: 'Settings', path: '/settings', icon: Settings }
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export const Sidebar = ({ open, onClose }: SidebarProps) => {
  const location = useLocation();

  return (
    <aside className={`fixed inset-y-0 left-0 z-30 w-[270px] overflow-hidden border-r border-white/10 bg-slate-950/95 shadow-glass backdrop-blur-xl transition-transform duration-300 md:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'} md:static`}>
      <div className="flex h-full flex-col justify-between p-5">
        <div>
          <Link to="/dashboard" className="mb-8 inline-flex items-center gap-3 rounded-3xl bg-emerald-500/10 px-4 py-3 text-slate-100 transition hover:bg-emerald-500/20">
            <Layers className="h-5 w-5 text-emerald-300" />
            <span className="text-sm font-semibold">MilkMate</span>
          </Link>
          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={`flex items-center gap-3 rounded-3xl px-4 py-3 text-sm transition ${active ? 'bg-emerald-500/15 text-emerald-300' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
          <p className="font-semibold text-slate-100">Pro Analytics</p>
          <p className="mt-1 text-xs leading-5 text-slate-500">Glassmorphism dashboard, charts, and real-time farm operations.</p>
        </div>
      </div>
    </aside>
  );
};
