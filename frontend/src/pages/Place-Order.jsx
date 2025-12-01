import React, { useState } from 'react'
import './Place-Order.css'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios';
import { useNavigate } from 'react-router-dom'

const PlaceOrder = () => {
  const { subtotal, delivery_fee, clearCart, setShowSearchBar, showToast, cart, addOrder } = React.useContext(ShopContext);
  const[method,setMethod]=useState('COD');
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', street:'', city:'', state:'', zipcode:'', country:'', phone:'' });
  const [lastOrder, setLastOrder] = useState(null);
  const navigate = useNavigate();

  const handleChange = (k, v) => setForm((s)=> ({...s, [k]: v}));

  const placeOrder = async (e) => {
    e.preventDefault();
    if (!form.firstName || !form.email) {
      alert('Please enter name and email');
      return;
    }
    // Prepare payload for backend
    const userId = localStorage.getItem('userId');
    const address = {
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      street: form.street,
      city: form.city,
      state: form.state,
      zipcode: form.zipcode,
      country: form.country,
      phone: form.phone,
    };
    const payload = {
      userId,
      items: cart,
      amount: subtotal + delivery_fee,
      address,
    };
    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URL;
      const res = await axios.post(`${backendUrl}/api/order/place`, payload, {headers: { token: localStorage.getItem('token') }});
      if (res.data.success) {
        clearCart();
        if (typeof setShowSearchBar === 'function') setShowSearchBar(false);
        showToast('Order placed — thank you!', 2500);
        setLastOrder(res.data.order);
        navigate('/my-orders');
      } else {
        showToast(res.data.message || 'Order failed', 2500);
      }
    } catch (err) {
      showToast('Server error', 2500);
    }
  }

  return (
    <div className="place-page">
      {lastOrder ? (
        <div className="order-confirmation">
          <h2>Order Placed Successfully!</h2>
          <p><strong>Order ID:</strong> {lastOrder._id}</p>
          <p><strong>Amount:</strong> {lastOrder.amount}</p>
          <p><strong>Status:</strong> {lastOrder.status}</p>
          <p><strong>Date:</strong> {new Date(lastOrder.date).toLocaleString()}</p>
          <p><strong>Payment Method:</strong> {lastOrder.paymentMethod}</p>
          <h3>Delivery Address</h3>
          <pre>{JSON.stringify(lastOrder.address, null, 2)}</pre>
        </div>
      ) : (
        <>
        <h2>DELIVERY <strong>INFORMATION</strong></h2>
        <div className="place-body">
          <form className="delivery-form" onSubmit={placeOrder}>
            <div className="row two">
              <input placeholder="First name" value={form.firstName} onChange={(e)=>handleChange('firstName', e.target.value)} />
              <input placeholder="Last name" value={form.lastName} onChange={(e)=>handleChange('lastName', e.target.value)} />
            </div>
            <input placeholder="Email address" required value={form.email} onChange={(e)=>handleChange('email', e.target.value)} />
            <input placeholder="Street" value={form.street} onChange={(e)=>handleChange('street', e.target.value)} />
            <div className="row two">
              <input placeholder="City" value={form.city} onChange={(e)=>handleChange('city', e.target.value)} />
              <input placeholder="State" value={form.state} onChange={(e)=>handleChange('state', e.target.value)} />
            </div>
            <div className="row two">
              <input placeholder="Zipcode" value={form.zipcode} onChange={(e)=>handleChange('zipcode', e.target.value)} />
              <input placeholder="Country" value={form.country} onChange={(e)=>handleChange('country', e.target.value)} />
            </div>
            <input placeholder="Phone" value={form.phone} onChange={(e)=>handleChange('phone', e.target.value)} />
          </form>

          <aside className="order-summary">
            <h3>CART <strong>TOTALS</strong></h3>
            <div className="totals-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="totals-row"><span>Shipping Fee</span><span>${delivery_fee.toFixed(2)}</span></div>
            <div className="totals-row total"><span>Total</span><span>${(subtotal + delivery_fee).toFixed(2)}</span></div>

            <div className="payment-methods">
              <h4>PAYMENT <strong>METHOD</strong></h4>
              <div className="methods">
                <label className="method"><input type="radio" name="pay"/> stripe</label>
                <label className="method"><input type="radio" name="pay"/> Razorpay</label>
                <label className="method"><input type="radio" name="pay" defaultChecked/> CASH ON DELIVERY</label>
              </div>
            </div>

            <button className="place-btn" onClick={placeOrder}>PLACE ORDER</button>
          </aside>
        </div>
        </>
      )}
    </div>
  );
}

export default PlaceOrder
