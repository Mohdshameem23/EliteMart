import React from 'react'
import './Cart.css'
import { ShopContext } from '../context/ShopContext'
import { useNavigate } from 'react-router-dom'
import bin_icon from '../assets/bin_icon.png'
const Cart = () => {
  const { cart, currency, delivery_fee, subtotal, updateCartItem, removeFromCart } = React.useContext(ShopContext);
  const navigate = useNavigate();

  return (
    <div className="cart-page">
      <h2 className="cart-title">YOUR <strong>CART</strong></h2>
      <div className="cart-body">
        <div className="cart-items">
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            cart.map((it) => (
              <div className="cart-row" key={`${it._id}-${it.size}`}>
                <img src={it.image} alt={it.name} className="cart-thumb"/>
                <div className="cart-desc">
                  <div className="cart-name">{it.name}</div>
                  <div className="cart-price">{currency}{it.price}</div>
                </div>
                <div className="cart-size">{it.size}</div>
                <div className="cart-qty">
                  <input type="number" value={it.qty} min={1} onChange={(e)=> updateCartItem(it._id, it.size, Number(e.target.value) || 1)} />
                </div>
                <button className="cart-remove" onClick={()=>removeFromCart(it._id, it.size)}><img src={bin_icon}></img></button>
              </div>
            ))
          )}
        </div>

        <aside className="cart-totals">
          <h3>CART <strong>TOTALS</strong></h3>
          <div className="totals-row"><span>Subtotal</span><span>{currency}{subtotal.toFixed(2)}</span></div>
          <div className="totals-row"><span>Shipping Fee</span><span>{currency}{delivery_fee.toFixed(2)}</span></div>
          <div className="totals-row total"><span>Total</span><span>{currency}{(subtotal + delivery_fee).toFixed(2)}</span></div>
          <button className="checkout-btn" onClick={() => navigate('/place-order')}>PROCEED TO CHECKOUT</button>
        </aside>
      </div>
    </div>
  )
}

export default Cart
