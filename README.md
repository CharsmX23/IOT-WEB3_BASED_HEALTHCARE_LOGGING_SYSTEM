# MEDLOCK

## IoT-Web3 Based Healthcare Logging System

MEDLOCK is an IoT-enabled healthcare monitoring system that integrates Raspberry Pi, healthcare sensors, and Ethereum smart contracts to provide secure, transparent, and tamper-proof logging of patient health data.

---

## Overview

The system collects physiological data from IoT sensors, processes it using Raspberry Pi, and securely records it on the Ethereum Sepolia blockchain through a Solidity smart contract.

---

## Architecture

```text
MAX30102 + PIR Sensor
          │
          ▼
 Raspberry Pi (Python)
          │
          ▼
      JSON Data
          │
          ▼
   Node.js Backend
          │
          ▼
 Smart Contract (Solidity)
          │
          ▼
 Ethereum Sepolia Network
          │
          ▼
 Etherscan Verification
```

---

## Technology Stack

### Hardware

- Raspberry Pi 5
- MAX30102 Pulse Oximeter Sensor
- PIR Motion Sensor
- 16×2 I2C LCD Display

### Software

- Python
- Node.js
- Solidity
- Hardhat
- ethers.js

### Blockchain

- Ethereum
- Sepolia Test Network
- MetaMask
- Etherscan

---

## Project Structure

```text
MEDLOCK
│
├── backend/
│   ├── pushData.js
│   └── data.json
│
├── contracts/
│   └── SensorStorage.sol
│
├── scripts/
│   └── deploy.js
│
├── sensor/
│   └── sensor.py
│
├── hardhat.config.js
├── package.json
└── README.md
```

---

## Installation

Clone the repository

```bash
git clone https://github.com/<username>/MEDLOCK.git
cd MEDLOCK
```

Install dependencies

```bash
npm install
```

---

## Compile Smart Contract

```bash
npx hardhat compile
```

---

## Deploy Smart Contract

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

---

## Run Backend

```bash
node backend/pushData.js
```

---

## Smart Contract

**Network:** Ethereum Sepolia

Contract Address:

```
0x1e5F73178604e827355B3F9667c8F9C8Ebcd70f2
```

Etherscan:

https://sepolia.etherscan.io/address/0x1e5F73178604e827355B3F9667c8F9C8Ebcd70f2

---

## Features

- Real-time heart rate monitoring
- Blood oxygen (SpO₂) monitoring
- Motion detection
- Raspberry Pi-based data acquisition
- JSON data pipeline
- Ethereum smart contract integration
- Immutable healthcare data logging
- Blockchain transaction verification

---

## Future Work

- Identity-Based Encryption (IBE)
- IPFS integration
- Decentralized access control
- AI-assisted health analytics
- Multi-user healthcare management

---

## License

This project was developed for academic and research purposes.
