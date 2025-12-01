import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all orders
  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError(null);
      try {
        const backendUrl = import.meta.env.VITE_BACKEND_URL;

        const res = await axios.post(
          `${backendUrl}/api/order/list`,
          {},
          {
            headers: {
              Authorization: localStorage.getItem('adminToken'),
            },
          }
        );

        if (res.data && res.data.orders) {
          setOrders(res.data.orders);
        } else {
          setOrders([]);
        }
      } catch (err) {
        setError('Failed to fetch orders');
      }
      setLoading(false);
    };

    fetchOrders();
  }, []);

  // Update order status
  const updateStatus = async (orderId, newStatus) => {
    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URL;

      const res = await axios.post(
        `${backendUrl}/api/order/status`,
        { orderId, status: newStatus },
        {
          headers: {
            Authorization: localStorage.getItem('adminToken'),
          },
        }
      );

      if (res.data.success) {
        // Update UI instantly
        setOrders(prev =>
          prev.map(order =>
            order._id === orderId ? { ...order, status: newStatus } : order
          )
        );
      } else {
        alert(res.data.message);
      }
    } catch (err) {
      console.error(err);
      alert('Failed to update order status');
    }
  };

  const statusOptions = ['Packing', 'Ready to ship', 'Delivered', 'Cancelled'];

  return (
    <div className="admin-orders-page" style={{ maxWidth: 900, margin: '0 auto', padding: '2rem' }}>
      <h2 style={{ fontWeight: 400, fontSize: '1.5rem', marginBottom: '2rem', letterSpacing: 1 }}>
        Order Page
      </h2>

      {/* Loading & Error */}
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {orders.map(order => {
            const itemSummary =
              order.items && order.items.length > 0
                ? order.items.map(i => `${i.name} x ${i.qty} ${i.size || ''}`).join(', ')
                : 'No items';

            const address = order.address || {};

            return (
              <div
                key={order._id}
                style={{
                  background: '#fff',
                  borderRadius: 10,
                  boxShadow: '0 2px 8px #eee',
                  padding: '2rem',
                  border: '1px solid #eee',
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'flex-start',
                  gap: '2rem',
                }}
              >
                <div
                  style={{
                    width: 60,
                    height: 60,
                    marginRight: 24,
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#888"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="7" width="18" height="13" rx="2" />
                    <path d="M16 3h-8v4h8V3z" />
                  </svg>
                </div>

                {/* MAIN DETAILS */}
                <div style={{ flex: 2 }}>
                  <div style={{ fontWeight: 500, fontSize: '1.1rem', marginBottom: 4 }}>
                    {itemSummary}
                  </div>
                  <div style={{ fontWeight: 600, marginBottom: 2 }}>Great Stock</div>

                  <div
                    style={{
                      color: '#222',
                      fontWeight: 400,
                      fontSize: '1rem',
                      marginBottom: 2,
                    }}
                  >
                    {address.street}
                    <br />
                    {address.city}, {address.state}, {address.country}, {address.zipcode}
                    <br />
                    {address.phone}
                  </div>
                </div>

                {/* RIGHT SECTION */}
                <div style={{ flex: 1, minWidth: 180, textAlign: 'left', marginRight: 24 }}>
                  <div style={{ marginBottom: 8 }}>
                    Items : {order.items ? order.items.length : 0}
                  </div>
                  <div style={{ marginBottom: 8 }}>${order.amount}</div>
                  <div style={{ marginBottom: 8 }}>Method : {order.paymentMethod}</div>
                  <div style={{ marginBottom: 8 }}>
                    Payment : {order.payment ? 'Paid' : 'Pending'}
                  </div>
                  <div style={{ marginBottom: 8 }}>
                    Date :
                    {new Date(order.date).toLocaleDateString('en-US', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </div>
                </div>

                {/* STATUS DROPDOWN */}
                <div style={{ minWidth: 140, textAlign: 'right' }}>
                  <select
                    value={order.status}
                    onChange={e => updateStatus(order._id, e.target.value)}
                    style={{
                      padding: '0.5rem 1.2rem',
                      borderRadius: 6,
                      border: '1px solid #ccc',
                      fontWeight: 500,
                      cursor: 'pointer',
                      background: '#fff',
                      color: '#222',
                    }}
                  >
                    {statusOptions.map(opt => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Orders;
