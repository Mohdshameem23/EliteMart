import React, { createContext, useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from 'react-router-dom';

export const ShopContext = createContext();

const ShopProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [token, setToken] = useState('');
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchBar, setShowSearchBar] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "" });

  const navigate = useNavigate();
  const currency = "₹";
  const delivery_fee = 100;
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  // -------------------- Search --------------------
  const toggleSearchBar = () => setShowSearchBar(prev => !prev);

  const performSearch = (searchTerm) => {
    const q = (searchTerm || "").trim();
    setSearchQuery(q);
    if (!q) return setSearchResults(products);

    const filterData = products.filter(
      p => p.name.toLowerCase().includes(q.toLowerCase()) ||
           (p.description && p.description.toLowerCase().includes(q.toLowerCase()))
    );
    setSearchResults(filterData);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setSearchResults(products);
  };

  // -------------------- Toast --------------------
  const showToast = (message, duration = 2000) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), duration);
  };

  // -------------------- LocalStorage Persistence --------------------
  useEffect(() => {
    try {
      const rawCart = localStorage.getItem("ecart_cart");
      setCart(rawCart ? JSON.parse(rawCart) : []);
      const rawOrders = localStorage.getItem("ecart_orders");
      setOrders(rawOrders ? JSON.parse(rawOrders) : []);
    } catch (err) {
      console.warn("Failed to load persisted data", err);
    }
  }, []);

  useEffect(() => {
    try { localStorage.setItem("ecart_cart", JSON.stringify(cart)); } catch {}
  }, [cart]);

  useEffect(() => {
    try { localStorage.setItem("ecart_orders", JSON.stringify(orders)); } catch {}
  }, [orders]);

  // -------------------- Products --------------------
  const getProductsData = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/product/allProduct`);
      if (res.data?.allProduct) {
        setProducts(res.data.allProduct);
        setSearchResults(res.data.allProduct);
      }
    } catch (err) {
      console.log("Get Products Error:", err);
    }
  };

  useEffect(() => {
    getProductsData();
  }, []);

  // -------------------- Cart Functions --------------------
  const addToCart = async (product, size = null, qty = 1) => {
    if (!product) return;
    const keyId = product._id;
    const keySize = size || product.sizes?.[0] || "default";

    // Update local cart
    setCart(prev => {
      const index = prev.findIndex(item => item._id === keyId && item.size === keySize);
      let updated;
      if (index > -1) {
        updated = [...prev];
        updated[index].qty += qty;
      } else {
        updated = [...prev, { _id: keyId, name: product.name, price: product.price, image: product.image?.[0], size: keySize, qty }];
      }
      showToast(`${product.name} added to cart`);
      return updated;
    });

    // Update backend
    if (!token) return;
    try {
      const res = await axios.post(
        `${backendUrl}/api/cart/addCart`,
        {
          userId: localStorage.getItem("userId"),
          itemId: keyId,
          size: keySize
        },
        { headers: { token } }
      );
      if (res.data.success) showToast("Cart updated on server");
      else showToast(res.data.message || "Server failed");
    } catch (err) {
      console.log("Add to cart API error:", err);
      showToast("Server error");
    }
  };

  const updateCartItem = async (id, size, quantity) => {
    setCart(prev => prev.map(it => it._id === id && it.size === size ? { ...it, qty: quantity } : it));
    if (!token) return;
    try {
      const res = await axios.post(
        `${backendUrl}/api/cart/updateCart`,
        { userId: localStorage.getItem("userId"), itemId: id, size, quantity },
        { headers: { token } }
      );
      if (res.data.success) showToast("Cart updated on server");
      else showToast(res.data.message || "Server failed");
    } catch (err) {
      console.log("Update cart API error:", err);
      showToast("Server error");
    }
  };

  const removeFromCart = (id, size) => setCart(prev => prev.filter(it => !(it._id === id && it.size === size)));

  const fetchUserCart = async () => {
    if (!token) return;
    try {
      const res = await axios.post(
        `${backendUrl}/api/cart/getUserCart`,
        { userId: localStorage.getItem("userId") },
        { headers: { token } }
      );
      if (res.data.success) {
        const items = Object.entries(res.data.cartData).flatMap(([itemId, sizes]) =>
          Object.entries(sizes).map(([size, qty]) => ({ _id: itemId, size, qty }))
        );
        setCart(items);
      } else showToast(res.data.message || "Failed to fetch cart");
    } catch (err) {
      console.log("Fetch cart error:", err);
      showToast("Server error");
    }
  };

  const subtotal = cart.reduce((sum, it) => sum + (it.price || 0) * (it.qty || 1), 0);

  // -------------------- Orders --------------------
  const addOrder = (order) => {
    const newOrder = { id: `ord_${Date.now()}`, date: new Date().toISOString(), status: "Order Placed", ...order };
    setOrders(prev => [newOrder, ...prev]);
    showToast("Order confirmed");
    return newOrder;
  };

  // -------------------- Token Restore --------------------
  useEffect(() => {
    if (!token && localStorage.getItem('token')) setToken(localStorage.getItem('token'));
  }, []);

  // -------------------- Context Value --------------------
  const value = {
    backendUrl,
    products,
    currency,
    delivery_fee,
    showSearchBar,
    toggleSearchBar,
    performSearch,
    searchResults,
    searchQuery,
    clearSearch,
    cart,
    addToCart,
    updateCartItem,
    removeFromCart,
    fetchUserCart,
    subtotal,
    toast,
    showToast,
    orders,
    addOrder,
    clearCart: () => setCart([]),
    token,
    setToken,
    navigate
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export default ShopProvider;
