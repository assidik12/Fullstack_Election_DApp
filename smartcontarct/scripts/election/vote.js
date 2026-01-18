const { ethers } = require("hardhat");

async function voteScript() {
  try {
    const [deployer, verifier, voter1, voter2, voter3, voter4] = await hre.ethers.getSigners();
    const address = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
    const contract = await hre.ethers.getContractAt("CampusElection", address, voter4);

    const candidates = await contract.vote(1);
    console.log("Vote successful: \n", candidates);
  } catch (error) {
    console.log(error);
  }
}

voteScript().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
