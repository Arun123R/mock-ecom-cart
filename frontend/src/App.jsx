import { useEffect, useState } from "react";
import api from "./api";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [receipt, setReceipt] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Load products and cart on mount
  useEffect(() => {
    loadProducts();
    loadCart();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await api.getProducts();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const loadCart = async () => {
    try {
      const cartData = await api.getCart();
      setCart(cartData); // always array
    } catch (err) {
      console.error("Error loading cart:", err);
      setCart([]); // fallback
    }
  };

  const addToCart = async (productId) => {
    try {
      await api.addToCart(productId, 1);
      await loadCart(); // reload cart after adding
    } catch (err) {
      console.error("Error adding to cart:", err);
    }
  };

  const removeFromCart = async (id) => {
    try {
      await api.removeFromCart(id); // delete request
      await loadCart(); // reload latest cart
    } catch (err) {
      console.error("Error removing from cart:", err);
    }
  };

  const handleCheckout = async () => {
    try {
      const receiptData = await api.checkout(cart, name, email);
      setReceipt(receiptData);
      setCart([]);
      setName("");
      setEmail("");
    } catch (err) {
      console.error("Error during checkout:", err);
    }
  };

  const total = cart.reduce((acc, item) => acc + item.product.price * item.qty, 0);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center" }}>🛒 Mock E-Com Cart</h1>

      {/* Products */}
      <h2>Products</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "16px",
        }}
      >
        {products.map((product) => (
          <div
            key={product._id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "10px",
              textAlign: "center",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
            <button
              onClick={() => addToCart(product._id)}
              style={{
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "5px",
                padding: "5px 10px",
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <hr />

      {/* Cart */}
      <h2>Cart</h2>
      {cart.length === 0 && <p>Your cart is empty.</p>}
      {cart.map((item) => (
        <div
          key={item._id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "8px",
          }}
        >
          <span>
            {item.product.name} — {item.qty} × ₹{item.product.price}
          </span>
          <button
            onClick={() => removeFromCart(item._id)}
            style={{
              backgroundColor: "#dc3545",
              color: "white",
              border: "none",
              borderRadius: "5px",
              padding: "5px 10px",
              cursor: "pointer",
            }}
          >
            ❌ Remove
          </button>
        </div>
      ))}
      <h3>Total: ₹{total}</h3>

      {/* Checkout */}
      {cart.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <h3>Checkout</h3>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ marginRight: "10px", padding: "5px" }}
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ marginRight: "10px", padding: "5px" }}
          />
          <button
            onClick={handleCheckout}
            style={{
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "5px",
              padding: "5px 10px",
            }}
          >
            Checkout
          </button>
        </div>
      )}

      {/* Receipt */}
      {receipt && (
        <div
          style={{
            marginTop: "30px",
            padding: "15px",
            border: "1px solid #ccc",
            borderRadius: "10px",
            backgroundColor: "#f8f8f8",
          }}
        >
          <h2>🧾 Order Receipt</h2>
          <p><b>Name:</b> {receipt.name}</p>
          <p><b>Email:</b> {receipt.email}</p>
          <p><b>Total Paid:</b> ₹{receipt.total}</p>
          <p><b>Timestamp:</b> {new Date(receipt.timestamp).toLocaleString()}</p>
          <button
            onClick={() => setReceipt(null)}
            style={{
              marginTop: "10px",
              padding: "5px 10px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "5px",
            }}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
