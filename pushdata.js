const { ethers } = require("ethers");
const fs = require("fs");
require("dotenv").config();

const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

const contractAddress = "YOUR_CONTRACT_ADDRESS";
const abi = [
  "function storeData(uint256 _pulse, bool _motion)"
];

const contract = new ethers.Contract(contractAddress, abi, wallet);

async function pushData() {
  const data = JSON.parse(fs.readFileSync("./data/data.json"));

  const tx = await contract.storeData(data.pulse, data.motion);
  await tx.wait();

  console.log("Data stored on blockchain!");
}

pushData();
