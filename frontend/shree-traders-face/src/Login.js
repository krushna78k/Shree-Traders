import React, { useState } from "react";
import axios from "axios";
import "./Login.css";

function Login({ setUser }) {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {

    if (!username || !password) {
      setError("Please enter username and password");
      return;
    }

    axios.get("http://localhost:8080/stock", {
      headers: {
        Authorization: "Basic " + btoa(username + ":" + password)
      }
    })
    .then(() => {

      const role =
        username.trim() === "Krushna"
          ? "ROLE_ADMIN"
          : "ROLE_USER";

      const loggedUser = {
        username: username.trim(),
        password: password.trim(),
        role: role
      };

      setUser(loggedUser);
      setError("");

    })
    .catch(() => {
      setError("Invalid username or password");
    });
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-title">
          🔐 ERP Login
        </div>

        <input
          type="text"
          placeholder="Username"
          className="login-input"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="login-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>

        {error && (
          <div className="login-error">
            {error}
          </div>
        )}

      </div>
    </div>
  );
}

export default Login;