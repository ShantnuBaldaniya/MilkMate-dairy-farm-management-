import React, { useState } from 'react';

const ExpenseManager = () => {
  const [expenses, setExpenses] = useState([
    { id: 1, date: '2026-04-08', category: 'Cattle Feed', amount: 4500, description: 'Purchased 10 bags of premium feed' },
    { id: 2, date: '2026-04-06', category: 'Medical/Vaccines', amount: 1200, description: 'Routine checkup Dr. Patel' },
  ]);
  
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ date: '', category: 'Cattle Feed', amount: '', description: '' });

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!formData.amount) return alert("Amount is required");
    
    const newExpense = { 
      id: Date.now(), 
      date: formData.date || new Date().toISOString().split('T')[0], 
      category: formData.category, 
      amount: Number(formData.amount),
      description: formData.description 
    };
    
    setExpenses([newExpense, ...expenses]);
    setShowForm(false);
    setFormData({ date: '', category: 'Cattle Feed', amount: '', description: '' });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3>Expense Management</h3>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)} style={{ background: showForm ? 'var(--surface-color)' : 'var(--danger)' }}>
          {showForm ? "Cancel" : "+ Add New Expense"}
        </button>
      </div>

      {showForm && (
        <div className="glass-card" style={{ marginBottom: '24px', borderLeft: '4px solid var(--danger)' }}>
          <h4 style={{ marginBottom: '16px' }}>Log New Expense</h4>
          <form onSubmit={handleAddExpense} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 2fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>Date</label>
              <input value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} type="date" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--surface-border)', background: 'rgba(0,0,0,0.2)', color: 'white', colorScheme: 'dark' }} required/>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>Category</label>
              <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--surface-border)', background: 'rgba(30,30,45,1)', color: 'white' }}>
                <option value="Cattle Feed">Cattle Feed</option>
                <option value="Medical/Vaccines">Medical/Vaccines</option>
                <option value="Labor">Labor/Salary</option>
                <option value="Equipment">Equipment Maintenance</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>Amount (₹)</label>
              <input value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} type="number" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--surface-border)', background: 'rgba(0,0,0,0.2)', color: 'white' }} required/>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>Description / Notes</label>
              <input value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} type="text" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--surface-border)', background: 'rgba(0,0,0,0.2)', color: 'white' }} />
            </div>
            <div style={{ gridColumn: 'span 4', display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
              <button type="submit" className="btn-primary" style={{ background: 'var(--danger)' }}>Save Expense</button>
            </div>
          </form>
        </div>
      )}

      <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '24px', borderBottom: '1px solid var(--surface-border)' }}>
          <h4 style={{ margin: 0 }}>Detailed Expense Logs</h4>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid var(--surface-border)' }}>
              <th style={{ padding: '16px' }}>Date</th>
              <th style={{ padding: '16px' }}>Category</th>
              <th style={{ padding: '16px' }}>Amount</th>
              <th style={{ padding: '16px' }}>Description</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map(exp => (
              <tr key={exp.id} style={{ borderBottom: '1px solid var(--surface-border)' }}>
                <td style={{ padding: '16px' }}>{exp.date}</td>
                <td style={{ padding: '16px' }}>{exp.category}</td>
                <td style={{ padding: '16px', color: 'var(--danger)', fontWeight: 'bold' }}>-₹{exp.amount}</td>
                <td style={{ padding: '16px', color: 'var(--text-muted)' }}>{exp.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ExpenseManager;
