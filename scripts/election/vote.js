const { ethers } = require("hardhat");

async function main() {
  try {
    const contract = await ethers.getContractFactory("Voter");
    const owner = await contract.attach("0x5FbDB2315678afecb367f032d93F642f64180aa3");

    const candidates = await owner.getTotalVotes();
    console.log(candidates);
  } catch (error) {
    console.log(error);
  }
}
// async function main() {
//   try {
//     const contract = await ethers.getContractFactory("Voter");
//     const owner = await contract.attach("0x5FbDB2315678afecb367f032d93F642f64180aa3");

//     const candidates = await owner.vote(1);
//     console.log(candidates);
//   } catch (error) {
//     console.log(error);
//   }
// }

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
