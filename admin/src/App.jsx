import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Add from "./pages/add";
import List from "./pages/list";
import Orders from "./pages/orders";
import Login from "./components/Login";
import "./App.css";

const App = () => {
  const [token, setToken] = useState(localStorage.getItem("adminToken") ? localStorage.getItem("adminToken") : '');
  useEffect(() => {
    localStorage.setItem("adminToken", token);
  }, [token]);
  return (
    <div className="admin-root">
      {token === "" ? (
        <Login setToken={setToken}/>
      ) : (
        <>
          <Navbar setToken={setToken} />
          <div className="admin-main flex">
            <Sidebar />
            <main className="admin-content">
              <Routes>
                <Route path="/add" element={<Add />} />
                <Route path="/list" element={<List />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="*" element={<Navigate to="/add" />} />
              </Routes>
            </main>
          </div>
        </>
      )}
    </div>
  );
};

export default App;
