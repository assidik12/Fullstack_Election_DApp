const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Voters contract deployed", function () {
  it("Should return the new greeting once it's changed", async function () {
    const Voters = await ethers.getContractFactory("Voter");
    const voters = await Voters.deploy();
    console.log("Voters deployed to:", voters.address);

    await voters.vote(1);
    expect(await voters.votes(1)).to.equal(1);
  });
});
