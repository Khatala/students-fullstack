import React, { useState } from "react";
import { loginAdmin } from "../api";

export default function Login({ onLoginSuccess, switchToRegister, showMessage }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      showMessage("Please fill all fields", "error");
      return;
    }

    setLoading(true);
    try {
      const data = await loginAdmin(username, password);
      localStorage.setItem("token", data.token);
      showMessage("Login successful!", "success");
      onLoginSuccess(data.token);
    } catch (err) {
      showMessage(err.response?.data?.message || "Login failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="form-container" onSubmit={handleLogin}>
      <h2>Admin Login</h2>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit" disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </button>
      <p>
        No account? <span className="link" onClick={switchToRegister}>Register</span>
      </p>
    </form>
  );
}
