// import React, { useState, useEffect, use } from "react";
import React, { useState, useEffect, useRef } from "react";

import logo from "../assets/logo.png";
import search_icon from "../assets/search_icon.png";
import profile_icon from "../assets/profile_icon.png";
import cart_icon from "../assets/cart_icon.png";
import "./Navbar.css";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { useLocation ,useNavigate} from "react-router-dom";
const Navbar = () => {
  const [hr, sethr] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const {setShowSearchBar}=React.useContext(ShopContext);
  const { cart,token,setToken } = React.useContext(ShopContext);
  const navigate=useLocation();
  const nav=useNavigate();
  const handleChange = () => {
    if(navigate.pathname!=="/collection"){
nav("/collection");
    }
  setShowSearchBar((prev) => !prev);

  }
  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("menu-open");
    } else {
      document.body.classList.remove("menu-open");
    }

    // cleanup on unmount
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);
  // Profile Dropdown States
const [openProfile, setOpenProfile] = useState(false);
const profileRef = useRef();

// Close dropdown on outside click
useEffect(() => {
  const handler = (e) => {
    if (profileRef.current && !profileRef.current.contains(e.target)) {
      setOpenProfile(false);
    }
  };
  document.addEventListener("mousedown", handler);
  return () => document.removeEventListener("mousedown", handler);
}, []);
const handleLogout=()=>{
  if(!token) return
  setToken('');
  localStorage.setItem('token','');
  nav('/login');
}
  return (
    <div className="navbar">
      <div className="nav-logo">
        <img src={logo} alt="Logo" />
      </div>
      {/* hamburger for mobile */}
      <button
        type="button"
        className="nav-hamburger"
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((s) => !s)}
      >
        <span />
        <span />
        <span />
      </button>
      <ul className={"nav-items " + (menuOpen ? "open" : "")}>
        <Link to="/" style={{ textDecoration: "none" }}>
          <li
            onClick={() => {
              sethr("home");
              if (menuOpen) setMenuOpen(false);
            }}
            className={hr === "home" ? "active" : ""}
          >
            HOME <hr />
          </li>
        </Link>
        <Link to="/collection" style={{ textDecoration: "none" }}>
          {" "}
          <li
            onClick={() => {
              sethr("collection");
              if (menuOpen) setMenuOpen(false);
            }}
            className={hr === "collection" ? "active" : ""}
          >
            COLLECTION <hr />
          </li>
        </Link>
        <Link to="/about" style={{ textDecoration: "none" }}>
          <li
            onClick={() => {
              sethr("about");
              if (menuOpen) setMenuOpen(false);
            }}
            className={hr === "about" ? "active" : ""}
          >
            ABOUT <hr />
          </li>
        </Link>
        <Link to="contact" style={{ textDecoration: "none" }}>
          <li
            onClick={() => {
              sethr("contact");
              if (menuOpen) setMenuOpen(false);
            }}
            className={hr == "contact" ? "active" : ""}
          >
            CONTACT <hr />
          </li>
        </Link>
      </ul>

      <div className="nav-icons">
        <img src={search_icon} alt="Search" onClick={handleChange} />
    <div className="profile-menu" ref={profileRef}>
  <img
    src={profile_icon}
    alt="Profile"
    className="profile-icon"
    onClick={() => token?setOpenProfile(!openProfile):nav('/login')}
  />

  <div className={`profile-dropdown ${openProfile ? "show" : ""}`}>
    <p onClick={() => nav("/profile")}>My Profile</p>
    <p onClick={() => nav("/my-orders")}>Orders</p>
    <p onClick={handleLogout}>Logout</p>
  </div>
</div>

        <img src={cart_icon} alt="Cart" onClick={() => nav('/cart')} style={{cursor:'pointer'}} />
      </div>
      <div className="nav-cart-count">{cart.length}</div>
    </div>
  );
};

export default Navbar;
