import { useState } from "react";
import { useReadContract, useWriteContract } from "wagmi";
import { ethers } from "ethers";
import marketAbi from "../../abi/MarketBet.json";
import "./MarketCard.css"; 

export default function MarketCard({ address }) {
  const { writeContractAsync } = useWriteContract();

  const { data: prediction } = useReadContract({
    address,
    abi: marketAbi.abi,
    functionName: "prediction",
  });

  const { data: status } = useReadContract({
    address,
    abi: marketAbi.abi,
    functionName: "getStatus",
  });

  const [amount, setAmount] = useState("");
  const [loadingYes, setLoadingYes] = useState(false);
  const [loadingNo, setLoadingNo] = useState(false);
  const [copied, setCopied] = useState(false);

  const placeBet = async (choice) => {
    if (!amount || Number(amount) <= 0)
      return alert("Ingresá un monto válido en ETH");

    try {
      choice === "yes" ? setLoadingYes(true) : setLoadingNo(true);
      await writeContractAsync({
        address,
        abi: marketAbi.abi,
        functionName: "placeBet",
        args: [choice === "yes"],
        value: ethers.parseEther(amount),
      });

      alert(`Apuesta ${choice === "yes" ? "a favor" : "en contra"} enviada ✅`);
      setAmount("");
    } catch (err) {
      console.error("❌ Error al apostar:", err);
      alert("Error al enviar la apuesta");
    } finally {
      setLoadingYes(false);
      setLoadingNo(false);
    }
  };

  const copyAddress = async () => {
    await navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="market-card col-12 col-md-6 col-lg-4">
      <div className="market-card-inner">
        <div className="market-card-body">
          <h6 className="market-title">
            {prediction ? String(prediction) : "Cargando..."}
          </h6>

          <p className="market-status">
            {status ? String(status) : "Leyendo estado..."}
          </p>

          <input
            type="number"
            step="0.001"
            min="0"
            className="market-input"
            placeholder="Ingresá cantidad en ETH"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <div className="market-buttons">
            <button
              onClick={() => placeBet("yes")}
              disabled={loadingYes}
              className="btn-yes"
            >
              {loadingYes ? "..." : "A favor"}
            </button>
            <button
              onClick={() => placeBet("no")}
              disabled={loadingNo}
              className="btn-no"
            >
              {loadingNo ? "..." : "En contra"}
            </button>
          </div>

          <div className="market-footer">
            <span className="market-address">
              <strong>Contrato:</strong> {address}
            </span>
            <button
              onClick={copyAddress}
              className={`btn-copy ${copied ? "copied" : ""}`}
            >
              {copied ? "Copiado!" : "Copiar"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
