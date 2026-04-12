import React, { useState } from 'react';

const ProductsHub = () => {
  const [products, setProducts] = useState([
    { id: 1, name: 'Fresh Paneer', stock: 15, unit: 'kg', price: 300 },
    { id: 2, name: 'Pure Ghee', stock: 10, unit: 'L', price: 700 },
  ]);
  
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', stock: '', unit: 'kg', price: '' });

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!formData.name) return alert("Product name is required");
    
    const newProduct = { 
      id: Date.now(), 
      name: formData.name, 
      stock: Number(formData.stock), 
      unit: formData.unit,
      price: Number(formData.price) 
    };
    
    setProducts([newProduct, ...products]);
    setShowForm(false);
    setFormData({ name: '', stock: '', unit: 'kg', price: '' });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3>Dairy Products Management</h3>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "+ Add New Product"}
        </button>
      </div>

      {showForm && (
        <div className="glass-card" style={{ marginBottom: '24px' }}>
          <h4 style={{ marginBottom: '16px' }}>Add Dairy Product</h4>
          <form onSubmit={handleAddProduct} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>Product Name</label>
              <input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} type="text" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--surface-border)', background: 'rgba(0,0,0,0.2)', color: 'white' }} required/>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>Initial Stock</label>
              <input value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} type="number" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--surface-border)', background: 'rgba(0,0,0,0.2)', color: 'white' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>Unit</label>
              <select value={formData.unit} onChange={e => setFormData({...formData, unit: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--surface-border)', background: 'rgba(30,30,45,1)', color: 'white' }}>
                <option value="kg">Kilograms (kg)</option>
                <option value="L">Liters (L)</option>
                <option value="pcs">Pieces</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>Price per unit (₹)</label>
              <input value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} type="number" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--surface-border)', background: 'rgba(0,0,0,0.2)', color: 'white' }} />
            </div>
            <div style={{ gridColumn: 'span 4', display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
              <button type="submit" className="btn-primary">Save Product</button>
            </div>
          </form>
        </div>
      )}

      <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
        <div style={{ padding: '24px', borderBottom: '1px solid var(--surface-border)' }}>
          <h4 style={{ margin: 0 }}>Available Products Inventory</h4>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid var(--surface-border)' }}>
              <th style={{ padding: '16px' }}>Product Name</th>
              <th style={{ padding: '16px' }}>Stock Quantity</th>
              <th style={{ padding: '16px' }}>Price per unit</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} style={{ borderBottom: '1px solid var(--surface-border)' }}>
                <td style={{ padding: '16px', fontWeight: 'bold' }}>{p.name}</td>
                <td style={{ padding: '16px' }}>{p.stock} {p.unit}</td>
                <td style={{ padding: '16px', color: 'var(--success)' }}>₹{p.price}/{p.unit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductsHub;
