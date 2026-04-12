import React, { useState } from 'react';

const CustomersHub = () => {
  const [customers, setCustomers] = useState([
    { id: 1, name: 'Sanjaybhai', phone: '+91 9876543210', cowPrice: 50, buffaloPrice: 60, totalMilkLiters: 120, monthlyTotalAmount: 6500 },
    { id: 2, name: 'Dairy Co-op', phone: '079-112233', cowPrice: 48, buffaloPrice: 58, totalMilkLiters: 1500, monthlyTotalAmount: 85000 },
  ]);
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', cowPrice: '', buffaloPrice: '' });

  const [activeMilkForm, setActiveMilkForm] = useState(null); // stores customer id
  const [milkEntry, setMilkEntry] = useState({ type: 'Buffalo', quantity: '' });

  const handleAddCustomer = (e) => {
    e.preventDefault();
    if (!formData.name) return alert("Name is required");
    
    const newCustomer = { 
      id: Date.now(), 
      name: formData.name, 
      phone: formData.phone, 
      cowPrice: Number(formData.cowPrice) || 0,
      buffaloPrice: Number(formData.buffaloPrice) || 0,
      totalMilkLiters: 0, 
      monthlyTotalAmount: 0 
    };
    
    setCustomers([newCustomer, ...customers]);
    setShowAddForm(false);
    setFormData({ name: '', phone: '', cowPrice: '', buffaloPrice: '' });
  };

  const handleSaveMilkEntry = (e, customerId) => {
    e.preventDefault();
    if (!milkEntry.quantity) return alert("Enter quantity");
    
    const customer = customers.find(c => c.id === customerId);
    const price = milkEntry.type === 'Cow' ? customer.cowPrice : customer.buffaloPrice;
    
    if (price === 0) return alert(`Please set a price for ${milkEntry.type} Milk for this customer first!`);

    const amountAdded = Number(milkEntry.quantity) * price;

    setCustomers(customers.map(c => {
      if (c.id === customerId) {
        return { 
          ...c, 
          totalMilkLiters: c.totalMilkLiters + Number(milkEntry.quantity),
          monthlyTotalAmount: c.monthlyTotalAmount + amountAdded
        };
      }
      return c;
    }));
    
    setActiveMilkForm(null);
    setMilkEntry({ type: 'Buffalo', quantity: '' });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3>Customers Management</h3>
        <button className="btn-primary" onClick={() => { setShowAddForm(!showAddForm); setActiveMilkForm(null); }}>
          {showAddForm ? "Cancel" : "+ Add New Customer"}
        </button>
      </div>

      {showAddForm && (
        <div className="glass-card" style={{ marginBottom: '24px', borderLeft: '4px solid var(--primary-color)' }}>
          <h4 style={{ marginBottom: '16px' }}>Add New Customer</h4>
          <form onSubmit={handleAddCustomer} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>Customer Name</label>
              <input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} type="text" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--surface-border)', background: 'rgba(0,0,0,0.2)', color: 'white' }} placeholder="e.g. Ramesh" required/>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>Phone Number</label>
              <input value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} type="text" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--surface-border)', background: 'rgba(0,0,0,0.2)', color: 'white' }} placeholder="e.g. 9876543210" />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>Cow Milk Price (₹/L)</label>
              <input value={formData.cowPrice} onChange={e => setFormData({...formData, cowPrice: e.target.value})} type="number" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--surface-border)', background: 'rgba(0,0,0,0.2)', color: 'white' }} placeholder="e.g. 50" />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>Buffalo Milk Price (₹/L)</label>
              <input value={formData.buffaloPrice} onChange={e => setFormData({...formData, buffaloPrice: e.target.value})} type="number" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--surface-border)', background: 'rgba(0,0,0,0.2)', color: 'white' }} placeholder="e.g. 60" />
            </div>
            <div style={{ gridColumn: 'span 4', display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
              <button type="submit" className="btn-primary">Save Customer</button>
            </div>
          </form>
        </div>
      )}

      <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid var(--surface-border)' }}>
              <th style={{ padding: '16px', fontWeight: '500' }}>Name</th>
              <th style={{ padding: '16px', fontWeight: '500' }}>Phone</th>
              <th style={{ padding: '16px', fontWeight: '500' }}>Prices (C/B)</th>
              <th style={{ padding: '16px', fontWeight: '500' }}>Total Monthly Milk</th>
              <th style={{ padding: '16px', fontWeight: '500' }}>Monthly Bill (₹)</th>
              <th style={{ padding: '16px', fontWeight: '500', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(c => (
              <React.Fragment key={c.id}>
                <tr style={{ borderBottom: '1px solid var(--surface-border)', background: activeMilkForm === c.id ? 'rgba(99, 102, 241, 0.1)' : 'transparent' }}>
                  <td style={{ padding: '16px' }}><strong>{c.name}</strong></td>
                  <td style={{ padding: '16px' }}>{c.phone}</td>
                  <td style={{ padding: '16px', color: 'var(--text-muted)' }}>₹{c.cowPrice} / ₹{c.buffaloPrice}</td>
                  <td style={{ padding: '16px' }}>{c.totalMilkLiters} L</td>
                  <td style={{ padding: '16px', color: 'var(--success)', fontWeight: 'bold' }}>₹ {c.monthlyTotalAmount}</td>
                  <td style={{ padding: '16px', textAlign: 'right' }}>
                    <button 
                      onClick={() => { setActiveMilkForm(activeMilkForm === c.id ? null : c.id); setShowAddForm(false); }} 
                      style={{ background: 'transparent', border: '1px solid var(--primary-color)', color: activeMilkForm === c.id ? 'var(--danger)' : 'var(--primary-color)', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer' }}
                    >
                      {activeMilkForm === c.id ? 'Cancel' : '+ Add Milk Entry'}
                    </button>
                  </td>
                </tr>

                {/* Inline form for adding milk entry */}
                {activeMilkForm === c.id && (
                  <tr>
                    <td colSpan="6" style={{ padding: '0', borderBottom: '1px solid var(--surface-border)' }}>
                      <div style={{ padding: '16px 24px', background: 'rgba(0,0,0,0.3)', display: 'flex', gap: '16px', alignItems: 'flex-end' }}>
                        <div style={{ flex: 1 }}>
                          <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: 'var(--text-muted)' }}>Milk Type</label>
                          <select value={milkEntry.type} onChange={e => setMilkEntry({...milkEntry, type: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--surface-border)', background: 'rgba(30,30,45,1)', color: 'white' }}>
                            <option value="Cow">Cow Milk (₹{c.cowPrice}/L)</option>
                            <option value="Buffalo">Buffalo Milk (₹{c.buffaloPrice}/L)</option>
                          </select>
                        </div>
                        <div style={{ flex: 1 }}>
                          <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: 'var(--text-muted)' }}>Quantity (Liters)</label>
                          <input value={milkEntry.quantity} onChange={e => setMilkEntry({...milkEntry, quantity: e.target.value})} type="number" step="0.5" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--surface-border)', background: 'rgba(0,0,0,0.2)', color: 'white' }} placeholder="Enter quantity" required/>
                        </div>
                        <div>
                          <button onClick={(e) => handleSaveMilkEntry(e, c.id)} className="btn-primary" style={{ padding: '12px 24px' }}>Save Entry</button>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomersHub;
