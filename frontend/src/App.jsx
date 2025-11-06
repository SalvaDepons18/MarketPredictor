import { useEffect, useState } from "react";
import { ethers } from "ethers";
import {
  useAccount,
  useReadContract,
  useWriteContract,
} from "wagmi";
import "bootstrap/dist/css/bootstrap.min.css";

import Header from "./components/Header";
import CreateMarketForm from "./components/CreateBetForm/CreateBetForm";
import MarketsList from "./components/BetsList";
import factoryAbi from "./abi/MarketBetFactory.json";

const factoryAddress = "0x9B70d5696F1EC4Ff2e0De3B4B2E7a692b0d0fB9F";

export default function App() {
  const { isConnected } = useAccount();
  const { writeContractAsync } = useWriteContract();
  const [view, setView] = useState("view");

  const { data: marketsData, refetch } = useReadContract({
    address: factoryAddress,
    abi: factoryAbi.abi,
    functionName: "getAllMarkets",
  });

  const markets = marketsData ?? [];

  useEffect(() => {
    const fetchMarkets = async () => {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const contract = new ethers.Contract(factoryAddress, factoryAbi.abi, provider);
        const allMarkets = await contract.getAllMarkets();
        console.log("🧠 getAllMarkets manual:", allMarkets);
      } catch (err) {
        console.error("💥 Error manual getAllMarkets:", err);
      }
    };
    fetchMarkets();
  }, []);

  return (
    <div
      style={{
        background: "#0f172a",
        minHeight: "100vh",
        color: "#e2e8f0",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <Header view={view} setView={setView} />

      {!isConnected ? (
        <div className="text-center mt-5">
          <h5>Conectá tu wallet para continuar</h5>
        </div>
      ) : (
        <div className="container py-5">
          {view === "create" && (
            <CreateMarketForm
              factoryAddress={factoryAddress}
              factoryAbi={factoryAbi.abi}
              writeContract={writeContractAsync}
              refetch={refetch}
              setView={setView}
            />
          )}
          {view === "view" && <MarketsList markets={markets} />}
        </div>
      )}
    </div>
  );
}
