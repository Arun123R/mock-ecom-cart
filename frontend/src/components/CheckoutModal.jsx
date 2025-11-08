import React, { useState } from 'react';

export default function CheckoutModal({ onSubmit, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: '#00000090', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: 'white', padding: '20px', borderRadius: '10px', width: '300px' }}>
        <h3>Checkout</h3>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" style={{ width: '100%', marginBottom: '10px' }} />
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" style={{ width: '100%', marginBottom: '10px' }} />
        <button onClick={() => onSubmit(name, email)} style={{ marginRight: '10px' }}>Submit</button>
        <button onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}
