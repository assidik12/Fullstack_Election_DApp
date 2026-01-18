const hre = require("hardhat");

async function main() {
  try {
    const [deployer, verifier, voter1, voter2, voter3, voter4] = await hre.ethers.getSigners();
    const contract = await hre.ethers.getContractAt("CampusElection", "0x5FbDB2315678afecb367f032d93F642f64180aa3", verifier);
    const RegisterVoter = await contract.registerVoter(voter4);
    await RegisterVoter.wait();
    console.log(`✅ Voter registered: ${voter4.address}`);
  } catch (error) {
    console.log("error : \n", error);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
