import React from 'react';

const DashboardHome = () => {
  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '32px' }}>
        <div className="glass-card">
          <h4 style={{ color: 'var(--text-muted)', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total Animals</h4>
          <div style={{ fontSize: '32px', fontWeight: '700', color: 'var(--primary-color)', marginTop: '8px' }}>---</div>
          <p style={{ fontSize: '13px', marginTop: '8px', color: 'var(--success)' }}>+3 since last month</p>
        </div>

        <div className="glass-card">
          <h4 style={{ color: 'var(--text-muted)', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Today's Milk</h4>
          <div style={{ fontSize: '32px', fontWeight: '700', color: 'var(--primary-color)', marginTop: '8px' }}>--- L</div>
          <p style={{ fontSize: '13px', marginTop: '8px', color: 'var(--success)' }}>+12 L from yesterday</p>
        </div>

        <div className="glass-card">
          <h4 style={{ color: 'var(--text-muted)', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Monthly Profit</h4>
          <div style={{ fontSize: '32px', fontWeight: '700', color: 'var(--primary-color)', marginTop: '8px' }}>$ ---</div>
          <p style={{ fontSize: '13px', marginTop: '8px', color: 'var(--success)' }}>15% increase</p>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '32px' }}>
        <h3>System Status</h3>
        <p style={{ marginTop: '16px' }}>Dairy Farm Management System UI loaded successfully.</p>
      </div>
    </>
  );
};

export default DashboardHome;
