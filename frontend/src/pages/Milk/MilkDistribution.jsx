import React, { useState } from 'react';

const MilkDistribution = () => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ date: '', quantity: '', destination: 'Dairy' });
  const [logs, setLogs] = useState([]);

  const handleAddMilk = (e) => {
    e.preventDefault();
    if (!formData.quantity) return alert("Quantity is required!");
    const newLog = { ...formData, id: Date.now() };
    setLogs([newLog, ...logs]);
    setShowForm(false);
    setFormData({ date: '', quantity: '', destination: 'Dairy' });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3>Milk Distribution & Sales</h3>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "+ New Milk Entry"}
        </button>
      </div>

      {showForm && (
        <div className="glass-card" style={{ marginBottom: '24px' }}>
          <h4 style={{ marginBottom: '16px' }}>Record Daily Milk</h4>
          <form onSubmit={handleAddMilk} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>Date</label>
              <input value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} type="date" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--surface-border)', background: 'rgba(0,0,0,0.2)', color: 'white', colorScheme: 'dark' }} required />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>Quantity (Liters)</label>
              <input value={formData.quantity} onChange={e => setFormData({...formData, quantity: e.target.value})} type="number" step="0.5" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--surface-border)', background: 'rgba(0,0,0,0.2)', color: 'white' }} placeholder="e.g. 50" required />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>Destination</label>
              <select value={formData.destination} onChange={e => setFormData({...formData, destination: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--surface-border)', background: 'rgba(30,30,45,1)', color: 'white' }}>
                <option value="Dairy">Sent to Dairy</option>
                <option value="DirectCustomer">Direct Customers</option>
                <option value="Products">Used for Products</option>
              </select>
            </div>
            <div style={{ gridColumn: 'span 3', display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
              <button type="submit" className="btn-primary">Save Entry</button>
            </div>
          </form>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '32px' }}>
        <div className="glass-card" style={{ borderLeft: '4px solid var(--primary-color)' }}>
          <h4 style={{ color: 'var(--text-muted)' }}>Sold to Customers</h4>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'var(--text-main)', marginTop: '12px' }}>45 L</div>
          <p style={{ marginTop: '8px', fontSize: '14px' }}>Today's direct distribution</p>
        </div>
        
        <div className="glass-card" style={{ borderLeft: '4px solid var(--success)' }}>
          <h4 style={{ color: 'var(--text-muted)' }}>Sent to Dairy</h4>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'var(--text-main)', marginTop: '12px' }}>120 L</div>
          <p style={{ marginTop: '8px', fontSize: '14px' }}>Deposited at collection center</p>
        </div>

        <div className="glass-card" style={{ borderLeft: '4px solid var(--warning)' }}>
          <h4 style={{ color: 'var(--text-muted)' }}>Used for Products</h4>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'var(--text-main)', marginTop: '12px' }}>15 L</div>
          <p style={{ marginTop: '8px', fontSize: '14px' }}>Converted to Paneer & Ghee</p>
        </div>
      </div>

      <div className="glass-card" style={{ padding: 0 }}>
        <div style={{ padding: '24px', borderBottom: '1px solid var(--surface-border)' }}>
          <h3>Recent Distribution Logs</h3>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid var(--surface-border)' }}>
              <th style={{ padding: '16px', fontWeight: '500' }}>Date</th>
              <th style={{ padding: '16px', fontWeight: '500' }}>Quantity (L)</th>
              <th style={{ padding: '16px', fontWeight: '500' }}>Destination</th>
            </tr>
          </thead>
          <tbody>
            {logs.map(log => (
              <tr key={log.id} style={{ borderBottom: '1px solid var(--surface-border)' }}>
                <td style={{ padding: '16px' }}>{log.date}</td>
                <td style={{ padding: '16px', fontWeight: 'bold' }}>{log.quantity} L</td>
                <td style={{ padding: '16px', color: 'var(--primary-hover)' }}>{log.destination}</td>
              </tr>
            ))}
            {logs.length === 0 && (
              <tr><td colSpan="3" style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>No recent logs. Add a new entry above.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MilkDistribution;
