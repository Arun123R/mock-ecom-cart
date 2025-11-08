import React from 'react';

export default function ProductList({ products, onAddToCart }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '20px',
        marginTop: '20px',
      }}
    >
      {products.length > 0 ? (
        products.map((p) => (
          <div
            key={p._id}
            style={{
              border: '1px solid #ddd',
              padding: '15px',
              borderRadius: '10px',
              textAlign: 'center',
              boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
            }}
          >
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <button
              onClick={() => onAddToCart(p._id)}
              style={{
                padding: '6px 12px',
                background: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              Add to Cart
            </button>
          </div>
        ))
      ) : (
        <p>No products found.</p>
      )}
    </div>
  );
}

