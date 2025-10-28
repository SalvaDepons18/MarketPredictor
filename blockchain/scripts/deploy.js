const hre = require("hardhat");

async function main() {
  const MarketBet = await hre.ethers.getContractFactory("MarketBet");

  const predictionText = "¿Sube el precio de ETH mañana?";
  const finalDate = Math.floor(Date.now() / 1000) + 86400;

  const marketBet = await MarketBet.deploy(predictionText, finalDate);
  await marketBet.waitForDeployment();

  console.log("✅ MarketBet deployed to:", await marketBet.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
