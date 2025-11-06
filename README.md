# MarketPredictor

> ⚠️ **Project in active development** — This decentralized app is still under construction.  
> Some features are incomplete or being refined.

---

**MarketPredictor** is a learning project created to understand **Web3 full-stack development**, combining **Ethereum smart contracts** with a modern **React frontend**.  
It takes inspiration from [Polymarket](https://polymarket.com/), replicating its main concept:

> *Allow anyone to create prediction markets and let other users bet on topics created by the community.*

---

## 🚀 Overview

Users can:
- Create new **prediction markets** with a description and closing date.  
- View all created markets in a clean, interactive dashboard.  
- Bet **in favor or against** any outcome using ETH.  
- See live status updates and confirmations directly from the blockchain.

---

## 🧩 Tech Stack

### Blockchain
- **Solidity** – Smart contracts (`MarketBet.sol`, `MarketBetFactory.sol`).
- **Hardhat** – Framework for compilation, deployment, and testing.
- **Ethers.js** – Contract interaction and blockchain communication.

### Frontend
- **React + Vite** – Modern, fast frontend setup.
- **Wagmi** – React hooks for reading/writing blockchain data.
- **RainbowKit / Web3Modal** – Wallet connection UI (MetaMask, etc.).
- **Bootstrap** – Quick layout and responsive design.
- **Ethers.js** – Client-side blockchain interface.

### Others
- **Node.js + npm** – Package management.
- **Environment variables** via `.env` for security and configuration.

---

## ⚡ Installation & Setup

### 1. Clone the repository

```
git clone <repo-url>
cd MarketPredictor
```

### 2. Install dependencies

```
cd blockchain
npm install

cd ../frontend
npm install
```

### 3. Environment Variables

**/blockchain/.env**
```
SEPOLIA_URL=https://sepolia.infura.io/v3/THE_TOKEN
PRIVATE_KEY=THE_PRIVATE_KEY
```

**/frontend/.env**
```
VITE_ALCHEMY_ID=THE_ID
```
### 4. Run frontend
```
cd frontend
npm run dev
```