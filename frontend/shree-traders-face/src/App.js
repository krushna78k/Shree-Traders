import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Layout from "./Layout";
import Login from "./Login";
import Stock from "./Stock";
import Customer from "./Customer";
import Dealer from "./Dealer";
import DealerView from "./DealerView";   // ✅ added
import CustomerDetails from "./CustomerDetails";
import DueList from "./DueList";

function App() {
  const [user, setUser] = useState(null);

  // Load user from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Login handler
  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  // Logout handler
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <Router>
      {user ? (
        <Routes>
          {/* Home -> Stock */}
          <Route
            path="/"
            element={
              <Layout user={user} onLogout={handleLogout}>
                <Stock user={user} />
              </Layout>
            }
          />

          {/* Stock */}
          <Route
            path="/stock"
            element={
              <Layout user={user} onLogout={handleLogout}>
                <Stock user={user} />
              </Layout>
            }
          />

          {/* Customer */}
          <Route
            path="/customer"
            element={
              <Layout user={user} onLogout={handleLogout}>
                <Customer user={user} />
              </Layout>
            }
          />

          {/* Customer Details */}
          <Route
            path="/customer/:id"
            element={
              <Layout user={user} onLogout={handleLogout}>
                <CustomerDetails user={user} />
              </Layout>
            }
          />

          {/* Dealer */}
          <Route
            path="/dealer"
            element={
              <Layout user={user} onLogout={handleLogout}>
                <Dealer user={user} />
              </Layout>
            }
          />

          {/* ✅ Dealer View Page */}
          <Route
            path="/dealer/:id"
            element={
              <Layout user={user} onLogout={handleLogout}>
                <DealerView />
              </Layout>
            }
          />

          {/* Due List */}
          <Route
            path="/due-list"
            element={
              <Layout user={user} onLogout={handleLogout}>
                <DueList user={user} />
              </Layout>
            }
          />

          {/* Redirect unknown routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      ) : (
        <Login setUser={handleLogin} />
      )}
    </Router>
  );
}

export default App;