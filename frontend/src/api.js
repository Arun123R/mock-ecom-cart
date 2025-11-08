import axios from "axios";

const API_URL = "http://localhost:5000/api";

const api = {
  getProducts: async () => {
    const res = await axios.get(`${API_URL}/products`);
    return res.data;
  },
  getCart: async () => {
    const res = await axios.get(`${API_URL}/cart`);
    return res.data.cart || []; // MUST return array
  },

  addToCart: async (productId, qty = 1) => {
    await axios.post(`${API_URL}/cart`, { productId, qty });
  },

  removeFromCart: async (id) => {
    await axios.delete(`${API_URL}/cart/${id}`);
  },

  checkout: async (cart, name, email) => {
    const cartItems = cart.map((item) => ({
      productId: item.product._id,
      qty: item.qty,
    }));

    const res = await axios.post(`${API_URL}/cart/checkout`, {
      cartItems,
      name,
      email,
    });

    return res.data;
  },
};

export default api;
