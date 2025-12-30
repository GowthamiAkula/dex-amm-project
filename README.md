# DEX Automated Market Maker (AMM) Project

Decentralized Exchange (DEX) implementing Uniswap V2-style AMM with constant product formula **x*y=k**.

## 📋 Features
- **Liquidity Provision**: Initial `sqrt(amountA*amountB)` & subsequent `(amountA*totalLiquidity)/reserveA`
- **Liquidity Removal**: Proportional `(liquidityAmount*reserveA)/totalLiquidity`
- **Token Swaps**: A→B, B→A with **0.3% fee** (`amountIn*997/1000`)
- **Price Oracle**: `reserveB/reserveA`
- **LP Tokens**: Track provider shares
- **Events**: `LiquidityAdded`, `LiquidityRemoved`, `Swap`

## 🏗️ Architecture
```
contracts/
├── DEX.sol (4741 bytes) - Core AMM logic
├── mockERC20.sol (453 bytes) - Test ERC20 tokens
test/ (28 passing tests)
├── DEX.test.js (3914 bytes)
├── MockERC20.test.js (171 bytes)
scripts/deploy.js (325 bytes)
deploy/1_deploy_dex.js (576 bytes)
Dockerfile + .dockerignore
```

## 🔢 Mathematical Implementation [file:30][file:31][file:32]

### 1. Initial Liquidity
```
liquidityMinted = sqrt(amountA * amountB)
```

### 2. Subsequent Liquidity  
```
liquidityMinted = (amountA * totalLiquidity) / reserveA
```

### 3. Liquidity Removal
```
amountA = (liquidityAmount * reserveA) / totalLiquidity
amountB = (liquidityAmount * reserveB) / totalLiquidity
```

### 4. Swap (0.3% Fee)
```
amountInWithFee = amountIn * 997
amountOut = (amountInWithFee * reserveOut) / ((reserveIn * 1000) + amountInWithFee)
```

## ✅ Test Results (28 Passing)
```
npx hardhat test → 28 passing (13ms)
✓ Liquidity Management (8 tests)
✓ Token Swaps (8 tests) 
✓ Price Calculations (3 tests)
✓ Fee Distribution (2 tests)
✓ Edge Cases (3 tests)
✓ Events (3 tests)
✓ MockERC20 (1 test)
```

## 🚀 Quick Start

### Docker (Recommended)
```
docker build -t dex-amm .
docker run dex-amm npm test  # 28 passing
```

### Local
```
npm install
npm run compile
npm test                    # 28 passing
npm run deploy             # Deploy locally
```

## 📦 Package.json Scripts
```
{
  "test": "hardhat test",
  "compile": "hardhat compile", 
  "deploy": "hardhat run scripts/deploy.js"
}
```

## 🔧 Tech Stack
- **Solidity**: ^0.8.20
- **Hardhat**: ^2.22.2  
- **OpenZeppelin**: ^5.4.0
- **Chai**: ^4.5.0
- **Ethers**: ^6.13.2
- **Docker**: node:18-alpine
