const { ethers } = require("hardhat");

async function main() {
  // 1. Get the contract factory
  const MyNFT = await ethers.getContractFactory("MyNFT");

  // 2. Deploy the contract
  const myNFT = await MyNFT.deploy();

  // 3. Wait for deployment to finish
  await myNFT.waitForDeployment();

  // 4. Log the address
  console.log("MyNFT deployed to:", await myNFT.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});