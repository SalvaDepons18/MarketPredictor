import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { sepolia } from "wagmi/chains";

export const config = getDefaultConfig({
  appName: "MarketBet",
  projectId: "marketbet-app",
  chains: [sepolia],
  ssr: false,
});
