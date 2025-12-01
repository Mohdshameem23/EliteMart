import React from "react";
import logo from "../assets/logo.png";
import "./Navbar.css";

const Navbar = () => {
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    window.location.reload();
  };

  return (
    <header className="admin-navbar">
      <div className="admin-navbar-left">
        <img src={logo} alt="logo" className="admin-logo" />
      </div>

      <div className="admin-navbar-right">
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;
