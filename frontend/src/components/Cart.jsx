import React, { useState } from 'react';
import api from '../api'; // ensure api.js path is correct

export default function Cart({ cart, setCart }) {
  const [loading, setLoading] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  const handleRemove = async (id) => {
    try {
      setLoading(true);
      await api.removeFromCart(id);
      const updated = await api.getCart();
      setCart(updated);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckout = async () => {
    try {
      setLoading(true);
      const receipt = await api.checkout(cart, "Test User", "test@example.com");
      alert(`✅ Checkout Success!\nTotal: ₹${receipt.total}\nTime: ${receipt.timestamp}`);
      setCart([]); // empty cart
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ marginTop: '30px' }}>
      <h2>🛒 Cart</h2>
      {cart.map((item) => (
        <div
          key={item._id}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '10px',
            padding: '8px',
            border: '1px solid #ddd',
            borderRadius: '8px',
          }}
        >
          <span>{item.product.name} (x{item.qty})</span>
          <span>₹{item.product.price * item.qty}</span>
          <button
            onClick={() => handleRemove(item._id)}
            disabled={loading}
            style={{
              background: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              padding: '5px 10px',
            }}
          >
            Remove
          </button>
        </div>
      ))}
      <h3>Total: ₹{total}</h3>
      {cart.length > 0 && (
        <button
          onClick={handleCheckout}
          disabled={loading}
          style={{
            background: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            padding: '8px 15px',
          }}
        >
          {loading ? 'Processing...' : 'Checkout'}
        </button>
      )}
    </div>
  );
}
