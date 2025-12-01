import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './MyOrders.css';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Track button text for EACH ORDER
  const [statusToggle, setStatusToggle] = useState({});

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError(null);
      try {
        const backendUrl = import.meta.env.VITE_BACKEND_URL;
        const userId = localStorage.getItem("userId");

        const res = await axios.post(
          `${backendUrl}/api/order/userOrders`,
          { userId },
          { headers: { token: localStorage.getItem("token") } }
        );

        if (res.data && res.data.orders) {
          setOrders(res.data.orders);

          // initialize toggle status for each order
          const initialToggle = {};
          res.data.orders.forEach(o => {
            initialToggle[o._id] = "Track Order";
          });
          setStatusToggle(initialToggle);
        }
      } catch (err) {
        setError("Failed to fetch orders");
      }
      setLoading(false);
    };

    fetchOrders();
  }, []);

  // Handle the toggling for individual orders
  const handleTrackClick = (orderId, actualStatus) => {
    setStatusToggle(prev => ({
      ...prev,
      [orderId]: prev[orderId] === "Track Order" ? actualStatus : "Track Order"
    }));
  };

  return (
    <div className="my-orders-page" style={{ maxWidth: 900, margin: '0 auto', padding: '2rem' }}>
      <h2 style={{ fontWeight: 400, fontSize: '2rem', marginBottom: '2rem', letterSpacing: 1 }}>
        MY <strong>ORDERS</strong> <span style={{ borderBottom: '2px solid #ddd', marginLeft: 10, width: 40, display: 'inline-block' }}></span>
      </h2>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {orders.map(order => {
            const item = order.items && order.items[0];

            return (
              <div key={order._id} style={{ display: 'flex', alignItems: 'center', background: '#fff', borderRadius: 10, boxShadow: '0 2px 8px #eee', padding: '1.2rem 2rem', border: '1px solid #eee' }}>
                
                {/* Product Image */}
                <div style={{ width: 90, height: 90, marginRight: 24, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {item?.image ? (
                    <img src={item.image} alt={item.name} style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8 }} />
                  ) : (
                    <div style={{ width: 80, height: 80, background: '#f5f5f5', borderRadius: 8 }} />
                  )}
                </div>

                {/* Order Details */}
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500, fontSize: '1.1rem', marginBottom: 4 }}>{item?.name}</div>
                  <div style={{ color: '#222', fontWeight: 400, fontSize: '1rem', marginBottom: 2 }}>
                    ${item?.price} &nbsp; Quantity: {item?.qty} &nbsp; Size: {item?.size}
                  </div>
                  <div style={{ color: '#888', fontSize: '0.95rem', marginBottom: 2 }}>
                    Date: {new Date(order.date).toLocaleDateString()}
                  </div>
                </div>

                {/* Status Section */}
                <div style={{ minWidth: 180, textAlign: 'left', marginRight: 24 }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', fontWeight: 500 }}>
                    <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#34c759', marginRight: 8 }}></span>
                    {statusToggle[order._id]}
                  </span>
                </div>

                {/* Track Button */}
                <div>
                  <button
                    style={{ padding: '0.5rem 1.2rem', borderRadius: 6, border: '1px solid #ccc', cursor: 'pointer', background: '#fff' }}
                    onClick={() => handleTrackClick(order._id, order.status)}
                  >
                    Track Order
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
