const { ethers } = require("hardhat");

async function main() {
  try {
    const contract = await ethers.getContractFactory("Voter");
    const owner = await contract.attach("0x5FbDB2315678afecb367f032d93F642f64180aa3");

    const candidates = await owner.addCandidate("anis baswedan", "1");
    console.log(candidates);
  } catch (error) {
    console.log(error);
  }
}

main()
  .then(() => {
    console.log("Success");
    process.exit(0);
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
