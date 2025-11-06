import { ConnectButton } from "@rainbow-me/rainbowkit";

export default function Header({ view, setView }) {
  return (
    <header className="d-flex justify-content-between align-items-center p-3 border-bottom border-secondary">
      <h3 className="fw-bold text-light m-0">MarketBet</h3>

      <div className="d-flex align-items-center gap-2">
        <button
          onClick={() => setView("create")}
          className={`btn btn-sm ${
            view === "create" ? "btn-info" : "btn-outline-info"
          }`}
        >
          Crear apuesta
        </button>
        <button
          onClick={() => setView("view")}
          className={`btn btn-sm ${
            view === "view" ? "btn-info" : "btn-outline-info"
          }`}
        >
          Ver apuestas
        </button>
        <ConnectButton />
      </div>
    </header>
  );
}
