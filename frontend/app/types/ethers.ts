/**
 * Type definitions for Ethers.js blockchain interactions
 * @module types/ethers
 */

import { BrowserProvider, Contract, Signer } from "ethers";

/**
 * Extended Window interface with Ethereum provider
 */
export interface EthereumWindow extends Window {
  ethereum?: {
    isMetaMask?: boolean;
    request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
    on: (event: string, callback: (...args: unknown[]) => void) => void;
    removeListener?: (event: string, callback: (...args: unknown[]) => void) => void;
  };
}

/**
 * Transaction response from blockchain
 */
export interface TransactionResponse {
  wait: () => Promise<void>;
  hash: string;
}

/**
 * Smart Contract instance type (use Contract from ethers)
 */
export type ContractInstance = Contract;

export type { BrowserProvider, Signer };
