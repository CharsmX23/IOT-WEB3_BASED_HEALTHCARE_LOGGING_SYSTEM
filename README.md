# IOT-WEB3_BASED_HEALTHCARE_LOGGING_SYSTEM
IoT-based health monitoring system integrated with Ethereum smart contracts for secure data logging and transparency
Overall Architecture of our system

Pulse Sensor + PIR
        ->
Raspberry Pi (Python)
        ->
JSON Data
        ->
Node.js Backend
        ->
Smart Contract (Solidity)
        ->
Ethereum Sepolia Network
        ->
Etherscan Verification

# Compile
npx hardhat compile

# Deploy
npx hardhat run scripts/deploy.js --network sepolia

# Run backend
node backend/pushData.js
## 🔗 Deployed Contract
https://sepolia.etherscan.io/address/0x1e5F73178604e827355B3F9667c8F9C8Ebcd70f2
