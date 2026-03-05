import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/layout.css";

function Sidebar() {

  const navigate = useNavigate();

  return (

    <div className="sidebar">

      <div className="logo">
        Shree Traders
      </div>

      <button onClick={() => navigate("/stock")}>
        📦 Stock
      </button>

      <button onClick={() => navigate("/customer")}>
        👥 Customers
      </button>

      <button onClick={() => navigate("/")}>
        📊 Dashboard
      </button>

    </div>

  );

}

export default Sidebar;