import React from "react";
import "./Sidebar.css";
import add_icon from "../assets/add_icon.png";
import order_icon from "../assets/order_icon.png";
import { Link } from "react-router-dom";

const Sidebar = () =>{

  return (
    <aside className="admin-sidebar" aria-label="Admin sidebar">
      <nav className="admin-sidebar-nav">
        <Link to="/add" style={{textDecoration:'none'}}>
          <button className="nav-item">
            <span className="nav-icon" aria-hidden>
              <img src={add_icon}></img>
            </span>

            <span className="nav-label">Add Items</span>
          </button>
        </Link>
        <Link to="/list" style={{textDecoration:'none'}}>
          <button className="nav-item">
            <span className="nav-icon" aria-hidden>
              <img src={order_icon}></img>
            </span>
            <span className="nav-label">List Items</span>
          </button>
        </Link>
        <Link to="/orders"  style={{textDecoration:'none'}}>
          <button className="nav-item">
            <span className="nav-icon" aria-hidden>
              <img src={order_icon}></img>
            </span>

            <span className="nav-label">Orders</span>
          </button>
        </Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
