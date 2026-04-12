import React from 'react';

const FinanceHub = () => {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3>Financial Reports & Expenses</h3>
        <button className="btn-primary" style={{ background: 'var(--danger)' }}>+ Add Expense</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '32px' }}>
        <div className="glass-card" style={{ borderLeft: '4px solid var(--success)' }}>
          <h4 style={{ color: 'var(--text-muted)' }}>Total Monthly Income</h4>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'var(--success)', marginTop: '12px' }}>₹ 45,000</div>
        </div>
        
        <div className="glass-card" style={{ borderLeft: '4px solid var(--danger)' }}>
          <h4 style={{ color: 'var(--text-muted)' }}>Total Monthly Expenses</h4>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'var(--danger)', marginTop: '12px' }}>₹ 18,200</div>
        </div>

        <div className="glass-card" style={{ borderLeft: '4px solid var(--primary-color)' }}>
          <h4 style={{ color: 'var(--text-muted)' }}>Net Profit </h4>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'var(--primary-color)', marginTop: '12px' }}>₹ 26,800</div>
        </div>
      </div>

      <div className="glass-card">
        <h3>Recent Expenses</h3>
        <p style={{ marginTop: '16px', color: 'var(--text-muted)' }}>Expense tracking API integration here.</p>
      </div>
    </div>
  );
};

export default FinanceHub;
