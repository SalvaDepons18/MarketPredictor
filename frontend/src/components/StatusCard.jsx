import React from "react";

/**
 * StatusCard (versión compacta con fondo difuminado)
 *
 * Props:
 * - type: "success" | "error" | "info"
 * - title: string
 * - message: string (opcional)
 * - onClose: function (callback opcional al cerrar)
 */

export default function StatusCard({ type = "info", title, message, onClose }) {
  const config = {
    success: {
      icon: "✅",
      color: "text-success",
      border: "border-success",
    },
    error: {
      icon: "❌",
      color: "text-danger",
      border: "border-danger",
    },
    info: {
      icon: "ℹ️",
      color: "text-info",
      border: "border-info",
    },
  };

  const { icon, color, border } = config[type] ?? config.info;

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
      style={{
        backgroundColor: "rgba(0, 0, 0, 0.45)",
        backdropFilter: "blur(8px)",
        zIndex: 9999,
        animation: "fadeIn 0.2s ease-in-out",
      }}
    >
      <div
        className={`card shadow-lg p-4 text-center bg-dark ${border}`}
        style={{
          width: "20rem",
          borderRadius: "1rem",
          borderWidth: "2px",
          animation: "scaleIn 0.25s ease-in-out",
        }}
      >
        <div className={`fs-1 mb-3 ${color}`}>{icon}</div>
        <h6 className={`fw-bold ${color} mb-2`}>{title}</h6>
        {message && (
          <p className="text-light small mb-3">{message}</p>
        )}
        {onClose && (
          <button
            onClick={onClose}
            className="btn btn-outline-light btn-sm px-4 fw-semibold"
          >
            Cerrar
          </button>
        )}
      </div>

      {/* Animaciones inline (CSS-in-JS) */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes scaleIn {
            from { transform: scale(0.9); opacity: 0.8; }
            to { transform: scale(1); opacity: 1; }
          }
        `}
      </style>
    </div>
  );
}
