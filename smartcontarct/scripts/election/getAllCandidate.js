const { ethers } = require("hardhat");

async function getCandidates() {
  try {
    const contract = await ethers.getContractAt("CampusElection", "0x5FbDB2315678afecb367f032d93F642f64180aa3");

    const candidates = await contract.getCandidate(1);
    console.log(candidates);
  } catch (error) {
    console.log(error);
  }
}

getCandidates();
