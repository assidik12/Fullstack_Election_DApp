const hre = require("hardhat");

async function main() {
  console.log("Starting deployment...");

  // 1. Tentukan Waktu (Unix Timestamp dalam detik)
  // Math.floor(Date.now() / 1000) konversi milidetik JS ke detik Solidity
  const now = Math.floor(Date.now() / 1000);

  const startTime = now + 60; // Mulai 1 menit dari sekarang (kasih buffer waktu)
  const votingDuration = 24 * 60 * 60; // Durasi 24 jam (86400 detik)
  const endTime = startTime + votingDuration;

  console.log(`Setting Election Schedule:`);
  console.log(`- Start: ${new Date(startTime * 1000).toLocaleString()}`);
  console.log(`- End:   ${new Date(endTime * 1000).toLocaleString()}`);

  const [deployer, verifier] = await hre.ethers.getSigners();

  // 2. Ambil Contract Factory
  const CampusElection = await hre.ethers.getContractFactory("CampusElection");

  // 3. Deploy dengan Parameter
  const election = await CampusElection.deploy(startTime, endTime);

  // 4. Tunggu sampai transaksi confirmed di blockchain
  await election.waitForDeployment();

  const address = await election.getAddress();
  console.log(`✅ CampusElection deployed successfully to: ${address}`);

  // Opsional: Verifikasi parameter tersimpan benar
  const savedStart = await election.electionStartTime();
  const savedEnd = await election.electionEndTime();
  console.log(`Verified On-Chain Params -> Start: ${savedStart}, End: ${savedEnd}`);

  const contract = await hre.ethers.getContractAt("CampusElection", address, deployer);
  const setCommittee = await contract.addBranchCommittee(verifier.address);
  await setCommittee.wait();
  console.log(`✅ Verifier set to: ${verifier.address}`);

  // 5. cek role
  console.log("Fetching role identifiers...");

  const isAdmin = await contract.hasRole(await contract.DEFAULT_ADMIN_ROLE(), deployer.address);
  console.log(`  Deployer (${deployer.address}) has admin role: ${isAdmin}`);

  const isVerifier = await contract.hasRole(await contract.VERIFIER_ROLE(), verifier.address);
  console.log(`  Verifier (${verifier.address}) has role: ${isVerifier}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
