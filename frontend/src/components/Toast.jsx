import React from 'react'
import './Toast.css'
import { ShopContext } from '../context/ShopContext'

const Toast = () => {
  const { toast } = React.useContext(ShopContext);
  if (!toast || !toast.show) return null;
  return (
    <div className="toast">{toast.message}</div>
  )
}

export default Toast
