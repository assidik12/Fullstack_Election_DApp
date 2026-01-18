const { ethers } = require("hardhat");

async function main() {
  try {
    const [minterSigner] = await ethers.getSigners();
    const contract = await ethers.getContractAt("CampusElection", "0x5FbDB2315678afecb367f032d93F642f64180aa3", minterSigner);

    const candidates = await contract.addCandidate("anita", "Manajemen");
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
