import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Droplets, Banknote, Package, Activity, LogOut, Receipt } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  const path = location.pathname;

  const getStyle = (currentPath) => ({
    padding: '12px 16px',
    textDecoration: 'none',
    color: path === currentPath ? 'var(--text-main)' : 'var(--text-muted)',
    background: path === currentPath ? 'rgba(255,255,255,0.5)' : 'transparent',
    borderRadius: '8px',
    fontWeight: '500',
    transition: 'var(--transition)',
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  });

  return (
    <div className="sidebar-wrapper">
      <aside className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--primary-hover) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '20px', boxShadow: '0 4px 15px rgba(99, 102, 241, 0.4)' }}>
            M
          </div>
          <h2 style={{ margin: 0, color: 'var(--text-main)', letterSpacing: '1px' }}>MilkMate</h2>
        </div>
      
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
        <Link to="/" style={getStyle('/')}>
          <LayoutDashboard size={20} /> Dashboard
        </Link>
        <Link to="/animals" style={getStyle('/animals')}>
          <Activity size={20} /> Animals & Health
        </Link>
        <Link to="/customers" style={getStyle('/customers')}>
          <Users size={20} /> Customers
        </Link>
        <Link to="/milk-distribution" style={getStyle('/milk-distribution')}>
          <Droplets size={20} /> Milk Distribution
        </Link>
        <Link to="/products" style={getStyle('/products')}>
          <Package size={20} /> Products
        </Link>
        <Link to="/finance" style={getStyle('/finance')}>
          <Banknote size={20} /> Finance
        </Link>
        <Link to="/expenses" style={getStyle('/expenses')}>
          <Receipt size={20} /> Expenses
        </Link>
      </nav>

      <div style={{ marginTop: 'auto' }}>
        <button className="btn-primary" style={{ width: '100%', background: 'transparent', color: 'var(--danger)', border: '1px solid var(--danger)', boxShadow: 'none' }}>
          <LogOut size={18} /> Logout
        </button>
      </div>
      </aside>
    </div>
  );
};

const Header = () => {
  return (
    <header className="page-header glass-panel" style={{ padding: '16px 32px', marginBottom: '32px', border: 'none' }}>
      <h2 style={{ margin: 0 }}>Farm Management</h2>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <span style={{ fontWeight: '500' }}>Admin User</span>
        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--primary-hover)' }}></div>
      </div>
    </header>
  );
};

const Layout = () => {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Header />
        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
