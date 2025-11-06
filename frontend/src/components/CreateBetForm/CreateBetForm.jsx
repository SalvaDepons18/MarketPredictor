import { useState } from "react";
import StatusCard from "./StatusCard";
import { ethers } from "ethers";
import "./CreateMarketForm.css"; // ✅ Import del CSS separado

export default function CreateMarketForm({
  factoryAddress,
  factoryAbi,
  writeContract,
  refetch,
  setView,
}) {
  const [prediction, setPrediction] = useState("");
  const [finalDate, setFinalDate] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleCreate = async () => {
    if (!prediction || !finalDate)
      return setStatus({
        type: "error",
        title: "Campos incompletos",
        message: "Completá la descripción y la fecha límite.",
      });

    const unixDate = Math.floor(new Date(finalDate).getTime() / 1000);

    try {
      setIsLoading(true);
      setStatus(null);

      const tx = await writeContract({
        address: factoryAddress,
        abi: factoryAbi,
        functionName: "createMarket",
        args: [prediction, unixDate],
      });

      console.log("📤 TX enviada:", tx);

      // 🔄 Refrescar la página automáticamente después de 8 segundos
      setTimeout(() => window.location.reload(), 8000);

      const provider = new ethers.BrowserProvider(window.ethereum);
      await provider.waitForTransaction(tx.hash);

      console.log("✅ Confirmada en blockchain");
      await refetch();

      setStatus({
        type: "success",
        title: "Apuesta creada correctamente 🎉",
        message: "Tu predicción fue registrada y ya aparece en la lista.",
      });

      setPrediction("");
      setFinalDate("");
    } catch (err) {
      console.error("❌ Error al crear apuesta:", err);
      setStatus({
        type: "error",
        title: "Error al crear apuesta",
        message:
          err?.shortMessage || err?.message || "No se pudo enviar la transacción.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (status) {
    return (
      <StatusCard
        type={status.type}
        title={status.title}
        message={status.message}
        onClose={() => {
          setStatus(null);
          if (status.type === "success") setView("view");
        }}
      />
    );
  }

  return (
    <div className="create-form-container mx-auto">
      <h5 className="create-form-title">Crear nueva apuesta</h5>

      <div className="create-form-group">
        <label className="create-form-label">Descripción</label>
        <input
          type="text"
          className="create-form-input"
          placeholder="¿Subirá el precio de BTC mañana?"
          value={prediction}
          onChange={(e) => setPrediction(e.target.value)}
        />
      </div>

      <div className="create-form-group">
        <label className="create-form-label">Fecha de cierre</label>
        <input
          type="datetime-local"
          className="create-form-input"
          value={finalDate}
          onChange={(e) => setFinalDate(e.target.value)}
        />
      </div>

      <button
        onClick={handleCreate}
        disabled={isLoading}
        className="create-form-button"
      >
        {isLoading ? "Creando..." : "Crear apuesta"}
      </button>
    </div>
  );
}
