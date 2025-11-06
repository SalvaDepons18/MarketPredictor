const hre = require("hardhat");
const fs = require("fs");

async function main() {
  console.log("🚀 Compilando contratos...");
  await hre.run("compile");

  const [deployer] = await hre.ethers.getSigners();
  console.log("👤 Deployeando con la cuenta:", deployer.address);

  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("💰 Balance:", hre.ethers.formatEther(balance), "ETH");

  console.log("📦 Obteniendo contrato MarketBetFactory...");
  const Factory = await hre.ethers.getContractFactory("MarketBetFactory");

  console.log("⏳ Desplegando MarketBetFactory...");
  const factory = await Factory.deploy({ gasLimit: 4_000_000 });

  await factory.waitForDeployment();

  const factoryAddress = await factory.getAddress();
  console.log("✅ MarketBetFactory desplegado en:", factoryAddress);

  fs.writeFileSync(
    "./deployedFactory.json",
    JSON.stringify({ address: factoryAddress }, null, 2)
  );

  console.log("📝 Dirección guardada en deployedFactory.json");
}

main().catch((error) => {
  console.error("❌ Error durante el deploy:", error);
  process.exitCode = 1;
});
