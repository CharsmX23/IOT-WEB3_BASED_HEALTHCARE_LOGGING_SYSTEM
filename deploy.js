const hre = require("hardhat");

async function main() {
  const HealthData = await hre.ethers.getContractFactory("HealthData");
  const contract = await HealthData.deploy();

  await contract.deployed();

  console.log("Contract deployed to:", contract.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
