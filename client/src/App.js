
import React, { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import MessageModal from "./components/MessageModal";

function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [showRegister, setShowRegister] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");
  const [messageOpen, setMessageOpen] = useState(false);

  const showMessage = (text, type = "info") => {
    setMessage(text);
    setMessageType(type);
    setMessageOpen(true);
  };

  if (!user) {
    return (
      <div className="app-container">
        {showRegister ? (
          <Register
            switchToLogin={() => setShowRegister(false)}
            showMessage={showMessage}
          />
        ) : (
          <Login
            onLoginSuccess={(token) => {
              setToken(token);
              setUser({}); 
            }}
            switchToRegister={() => setShowRegister(true)}
            showMessage={showMessage}
          />
        )}

        {messageOpen && (
          <MessageModal
            message={message}
            type={messageType}
            onClose={() => setMessageOpen(false)}
          />
        )}
      </div>
    );
  }

  return (
    <Dashboard
      token={token}
      logout={() => {
        setUser(null);
        setToken(null);
      }}
      showMessage={showMessage}
    />
  );
}

export default App;
