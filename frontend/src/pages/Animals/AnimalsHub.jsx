import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const AnimalsHub = () => {
  const [animals, setAnimals] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ tag: '', breed: '', age: '', expected_calving: '' });

  useEffect(() => {
    // Initial dummy data
    setAnimals([
      { id: 1, tag: 'TAG-101', breed: 'Holstein', age: '3 years', expected_calving: '2026-08-15' },
      { id: 2, tag: 'TAG-102', breed: 'Jersey', age: '4 years', expected_calving: 'N/A' },
    ]);
  }, []);

  const handleAddAnimal = (e) => {
    e.preventDefault();
    if(!formData.tag) return alert("Ear Tag is required");
    
    // Simulating API POST request
    const newAnimal = { ...formData, id: Date.now() };
    setAnimals([newAnimal, ...animals]);
    setShowForm(false);
    setFormData({ tag: '', breed: '', age: '', expected_calving: '' });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3>Animals & Health Management</h3>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "+ Add New Animal"}
        </button>
      </div>

      {showForm && (
        <div className="glass-card" style={{ marginBottom: '24px' }}>
          <h4 style={{ marginBottom: '16px' }}>Add New Animal Record</h4>
          <form onSubmit={handleAddAnimal} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>Ear Tag Number</label>
              <input value={formData.tag} onChange={e => setFormData({...formData, tag: e.target.value})} type="text" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--surface-border)', background: 'rgba(0,0,0,0.2)', color: 'white' }} placeholder="e.g. TAG-105" />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>Breed</label>
              <input value={formData.breed} onChange={e => setFormData({...formData, breed: e.target.value})} type="text" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--surface-border)', background: 'rgba(0,0,0,0.2)', color: 'white' }} placeholder="e.g. Holstein" />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>Age</label>
              <input value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} type="text" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--surface-border)', background: 'rgba(0,0,0,0.2)', color: 'white' }} placeholder="e.g. 2 years" />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>Expected Calving Date</label>
              <input value={formData.expected_calving} onChange={e => setFormData({...formData, expected_calving: e.target.value})} type="date" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--surface-border)', background: 'rgba(0,0,0,0.2)', color: 'white', colorScheme: 'dark' }} />
            </div>
            <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
              <button type="submit" className="btn-primary">Save Animal</button>
            </div>
          </form>
        </div>
      )}

      <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid var(--surface-border)' }}>
              <th style={{ padding: '16px', fontWeight: '500' }}>Ear Tag</th>
              <th style={{ padding: '16px', fontWeight: '500' }}>Breed</th>
              <th style={{ padding: '16px', fontWeight: '500' }}>Age</th>
              <th style={{ padding: '16px', fontWeight: '500' }}>Expected Calving</th>
              <th style={{ padding: '16px', fontWeight: '500' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {animals.map(animal => (
              <tr key={animal.id} style={{ borderBottom: '1px solid var(--surface-border)' }}>
                <td style={{ padding: '16px' }}><strong>{animal.tag}</strong></td>
                <td style={{ padding: '16px' }}>{animal.breed}</td>
                <td style={{ padding: '16px' }}>{animal.age}</td>
                <td style={{ padding: '16px' }}>{animal.expected_calving || 'N/A'}</td>
                <td style={{ padding: '16px' }}>
                  <button style={{ background: 'transparent', border: '1px solid var(--primary-color)', color: 'var(--primary-color)', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer' }}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AnimalsHub;
