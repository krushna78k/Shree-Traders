import React from "react";
import { useNavigate } from "react-router-dom";

function Layout({ children, user, onLogout }) {

  const navigate = useNavigate();

  return (

    <div style={layoutStyle}>

      {/* SIDEBAR */}

      <div style={sidebarStyle}>

        <div style={logoStyle}>
          Shree Traders
        </div>

        <button style={menuButton} onClick={() => navigate("/stock")}>
          📦 Stock
        </button>

        <button style={menuButton} onClick={() => navigate("/customer")}>
          👥 Customers
        </button>

        <button style={menuButton} onClick={() => navigate("/dealer")}>
          🚚 Dealers
        </button>

        <button style={menuButton} onClick={() => navigate("/due-list")}>
          💰 Due List
        </button>

      </div>

      {/* MAIN AREA */}

      <div style={mainArea}>

        {/* TOP HEADER */}

        <div style={headerStyle}>

          <div style={welcomeText}>
            Welcome, <span style={{fontWeight:"600"}}>{user?.username}</span>
          </div>

          <button onClick={onLogout} style={logoutButton}>
            🚪 Logout
          </button>

        </div>

        {/* PAGE CONTENT */}

        <div style={contentStyle}>
          {children}
        </div>

      </div>

    </div>

  );

}

/* ------------------- STYLES ------------------- */

const layoutStyle = {
  display: "flex",
  minHeight: "100vh",
  fontFamily: "Segoe UI, sans-serif",
  background: "#f5f7fb"
};

const sidebarStyle = {
  width: "230px",
  background: "#111827",
  color: "white",
  padding: "25px 15px",
  display: "flex",
  flexDirection: "column",
  boxShadow: "2px 0 10px rgba(0,0,0,0.1)"
};

const logoStyle = {
  fontSize: "20px",
  fontWeight: "700",
  marginBottom: "30px",
  textAlign: "center",
  letterSpacing: "1px"
};

const menuButton = {
  display: "block",
  width: "100%",
  padding: "12px 15px",
  marginBottom: "8px",
  background: "transparent",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  textAlign: "left",
  fontSize: "15px",
  transition: "all 0.2s"
};

const mainArea = {
  flex: 1,
  display: "flex",
  flexDirection: "column"
};

const headerStyle = {
  background: "white",
  padding: "15px 30px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
};

const welcomeText = {
  fontSize: "15px",
  color: "#374151"
};

const logoutButton = {
  background: "#ef4444",
  color: "white",
  border: "none",
  padding: "8px 16px",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "500"
};

const contentStyle = {
  padding: "30px",
  overflow: "auto"
};

export default Layout;