const { ethers } = require("hardhat");

// async function main() {
//   try {
//     const contract = await ethers.getContractFactory("Voter");
//     const owner = await contract.attach("0x5FbDB2315678afecb367f032d93F642f64180aa3");

//     const candidates = await owner.registerUser("ahmad sofi sidik", "sofi.sidik12@gmail.com");
//     console.log("succes : \n", candidates);
//   } catch (error) {
//     console.log("error : \n", error);
//   }
// }
export async function Register() {
  try {
    const contract = await ethers.getContractFactory("Voter");
    const owner = await contract.attach("0x5FbDB2315678afecb367f032d93F642f64180aa3");

    const candidates = await owner.getUserInfo();
    console.log("succes : \n", candidates);
  } catch (error) {
    console.log("error : \n", error);
  }
}

main();
