import React from "react";

const colors = {
  success: "#00f0ff",
  error: "#ff3c3c",
  info: "#00c7e6",
};

export default function MessageModal({ message, type, onClose }) {
  return (
    <>
      <div className="overlay" onClick={onClose}></div>
      <div className="modal">
        <p style={{ color: colors[type], fontWeight: "bold", fontSize: "1.1rem" }}>{message}</p>
        <button className="primary" onClick={onClose}>OK</button>
      </div>
    </>
  );
}
