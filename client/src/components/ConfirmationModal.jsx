
import React from "react";

export default function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  message,
  confirmText = "Yes",
  cancelText = "Cancel",
}) {
  if (!isOpen) return null;

  return (
    <>
      <div className="overlay" onClick={onClose}></div>
      <div className="modal">
        <p style={{ fontWeight: "bold", fontSize: "1.1rem" }}>{message}</p>
        <div style={{ marginTop: "15px" }}>
          <button
            className="secondary"
            style={{ marginRight: "10px" }}
            onClick={onClose}
          >
            {cancelText}
          </button>
          <button className="primary delete" onClick={onConfirm}>
            {confirmText}
          </button>
        </div>
      </div>
    </>
  );
}
