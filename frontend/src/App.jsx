import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount, useReadContract, useWriteContract } from "wagmi";
import contractFile from "./abi/MarketBet.json";
import { ethers } from "ethers";
import "bootstrap/dist/css/bootstrap.min.css";

const contractAddress = "0x86f24e3C01A4b003Ad6c52dD761dF4BB435088bF";
const abi = contractFile.abi;

export default function App() {
  const { isConnected } = useAccount();
  const { data: prediction } = useReadContract({ address: contractAddress, abi, functionName: "prediction" });
  const { data: status } = useReadContract({ address: contractAddress, abi, functionName: "getStatus" });
  const { writeContract } = useWriteContract();

  const handleBet = () =>
    writeContract({
      address: contractAddress,
      abi,
      functionName: "placeBet",
      args: [true],
      value: ethers.parseEther("0.01"),
    });

  return (
    <div style={{ background: "#0f172a", minHeight: "100vh", color: "#e2e8f0", fontFamily: "Inter, sans-serif" }}>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center p-3 border-bottom border-secondary">
        <h3 className="fw-bold text-light m-0">MarketBet</h3>
        <ConnectButton />
      </div>

      {/* Main */}
      {isConnected && (
        <div className="container py-5 d-flex justify-content-center">
          <div className="card bg-dark border-0 shadow-sm" style={{ width: "22rem", borderRadius: "0.8rem" }}>
            <div className="card-body text-center text-light">
              <h5 className="text-info mb-3">Detalles de la Apuesta</h5>
              <p className="mb-1">
                <strong>Predicción:</strong>{" "}
                <span style={{ color: "white" }}>{String(prediction)}</span>
              </p>
              <p>
                <strong>Estado:</strong>{" "}
                <span style={{ color: "white" }}>{String(status)}</span>
              </p>
              <button onClick={handleBet} className="btn btn-primary mt-2 w-100 fw-semibold">
                Apostar 0.01 ETH
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
