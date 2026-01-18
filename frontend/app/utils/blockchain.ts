/**
 * Blockchain utility functions
 * @module utils/blockchain
 */

import { BrowserProvider, Contract, id, ZeroHash } from "ethers";
import type { EthereumWindow, ContractInstance } from "../types/ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "../config/contract";

/**
 * Role constants from OpenZeppelin AccessControl
 * These values are hardcoded to avoid ABI dependency issues
 */
const ROLES = {
  // DEFAULT_ADMIN_ROLE is bytes32(0)
  DEFAULT_ADMIN: ZeroHash,
  // VERIFIER_ROLE is keccak256("VERIFIER_ROLE")
  VERIFIER: id("VERIFIER_ROLE"),
} as const;

/**
 * Get Ethereum provider from window object
 * @throws {Error} If MetaMask is not installed
 */
export function getEthereumProvider() {
  const win = window as unknown as EthereumWindow;

  if (!win.ethereum) {
    throw new Error("MetaMask not detected. Please install MetaMask extension.");
  }

  return win.ethereum;
}

/**
 * Create ethers BrowserProvider instance
 * @returns {BrowserProvider} Ethers provider connected to MetaMask
 */
export function createProvider(): BrowserProvider {
  const ethereum = getEthereumProvider();
  return new BrowserProvider(ethereum);
}

/**
 * Create contract instance with signer
 * @param {BrowserProvider} provider - Ethers provider
 * @returns {Promise<ContractInstance>} Contract instance ready for transactions
 */
export async function createContractInstance(provider: BrowserProvider): Promise<ContractInstance> {
  const signer = await provider.getSigner();
  return new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer) as ContractInstance;
}

/**
 * Check if address has admin role
 * @param {ContractInstance} contract - Smart contract instance
 * @param {string} address - Wallet address to check
 * @returns {Promise<boolean>} True if address is admin
 */
export async function isAdmin(contract: ContractInstance, address: string): Promise<boolean> {
  try {
    // ✅ Use hardcoded role hash instead of contract property
    return await contract.hasRole(ROLES.DEFAULT_ADMIN, address);
  } catch (error) {
    console.error("Error checking admin role:", error);
    return false;
  }
}

/**
 * Check if address has verifier role
 * @param {ContractInstance} contract - Smart contract instance
 * @param {string} address - Wallet address to check
 * @returns {Promise<boolean>} True if address is verifier
 */
export async function isVerifier(contract: ContractInstance, address: string): Promise<boolean> {
  try {
    // ✅ Use hardcoded role hash instead of contract property
    return await contract.hasRole(ROLES.VERIFIER, address);
  } catch (error) {
    console.error("Error checking verifier role:", error);
    return false;
  }
}

/**
 * Get voter information from smart contract
 * @param {ContractInstance} contract - Smart contract instance
 * @param {string} address - Voter wallet address
 * @returns {Promise<{isRegistered: boolean, hasVoted: boolean, votedCandidateId: number}>}
 */
export async function getVoterInfo(contract: ContractInstance, address: string) {
  try {
    const voterData = await contract.voters(address);
    return {
      isRegistered: Boolean(voterData[0]),
      hasVoted: Boolean(voterData[1]),
      votedCandidateId: Number(voterData[2]),
    };
  } catch (error) {
    console.error("Error fetching voter info:", error);
    return {
      isRegistered: false,
      hasVoted: false,
      votedCandidateId: 0,
    };
  }
}

/**
 * Setup event listener for account changes
 * @param {Function} callback - Callback function when accounts change
 * @returns {Function} Cleanup function to remove listener
 */
export function onAccountsChanged(callback: (accounts: string[]) => void): () => void {
  const win = window as unknown as EthereumWindow;

  if (!win.ethereum) return () => {};

  const handler = (accounts: unknown) => {
    callback(accounts as string[]);
  };

  win.ethereum.on("accountsChanged", handler);

  // Return cleanup function
  return () => {
    if (win.ethereum?.removeListener) {
      win.ethereum.removeListener("accountsChanged", handler);
    }
  };
}
