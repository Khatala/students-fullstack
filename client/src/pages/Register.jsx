import React, { useState, useEffect } from "react";
import { registerAdmin } from "../api";

export default function Register({ switchToLogin, showMessage }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(""); // weak, medium, strong

  // Function to check password strength
  const checkStrength = (pwd) => {
    let score = 0;

    if (pwd.length >= 8) score++; // length
    if (/[A-Z]/.test(pwd)) score++; // uppercase
    if (/[a-z]/.test(pwd)) score++; // lowercase
    if (/\d/.test(pwd)) score++; // number
    if (/[@$!%*?&]/.test(pwd)) score++; // special character

    if (score <= 2) return "Weak";
    if (score === 3 || score === 4) return "Medium";
    if (score === 5) return "Strong";
  };

  useEffect(() => {
    setPasswordStrength(checkStrength(password));
  }, [password]);

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      showMessage("Please fill all fields", "error");
      return;
    }

    if (passwordStrength === "Weak") {
      showMessage("Password is too weak", "error");
      return;
    }

    setLoading(true);
    try {
      await registerAdmin(username, password);
      showMessage("Registration successful!", "success");
      switchToLogin();
    } catch (err) {
      showMessage(err.message || "Registration failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="form-container" onSubmit={handleRegister}>
      <h2>Admin Register</h2>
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
      {password && (
        <div className={`password-strength ${passwordStrength.toLowerCase()}`}>
          Password strength: {passwordStrength}
        </div>
      )}
      <button type="submit" disabled={loading}>
        {loading ? "Registering..." : "Register"}
      </button>
      <p>
        Already have account?{" "}
        <span className="link" onClick={switchToLogin}>Login</span>
      </p>
    </form>
  );
}
