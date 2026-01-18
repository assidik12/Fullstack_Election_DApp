/**
 * Custom React hooks for blockchain election app
 * @module hooks/useElection
 */

"use client";

import { useState, useEffect, useCallback } from "react";
import type { BrowserProvider } from "ethers";
import type { ContractInstance } from "../types/ethers";
import type { ElectionHook, Candidate, Role } from "../types/user";
import { createProvider, createContractInstance, isAdmin, isVerifier, getVoterInfo, onAccountsChanged } from "../utils/blockchain";
import { fetchCandidates, castVote, registerVoter as registerVoterService, addCandidate as addCandidateService } from "../services/contract";

/**
 * Main hook for election blockchain interactions
 * Manages wallet connection, contract instance, and all election operations
 *
 * @returns {ElectionHook} Election state and actions
 *
 * @example
 * ```tsx
 * const election = useElection();
 *
 * // Connect wallet
 * await election.connectWallet();
 *
 * // Vote for candidate
 * await election.vote(1);
 * ```
 */
export function useElection(): ElectionHook {
  // Provider & Contract state
  const [provider, setProvider] = useState<BrowserProvider | null>(null);
  const [contract, setContract] = useState<ContractInstance | null>(null);

  // User state
  const [address, setAddress] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<Role>("GUEST");
  const [isRegistered, setIsRegistered] = useState(false);
  const [hasVoted, setHasVoted] = useState(false);

  // Data state
  const [candidates, setCandidates] = useState<Candidate[]>([]);

  // UI state
  const [loading, setLoading] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  /**
   * Initialize provider and setup account change listener
   */
  useEffect(() => {
    try {
      const _provider = createProvider();
      setProvider(_provider);

      // Setup account change listener
      const cleanup = onAccountsChanged((accounts) => {
        if (accounts.length > 0) {
          setAddress(accounts[0]);
        } else {
          // User disconnected
          setAddress(null);
          setUserRole("GUEST");
          setContract(null);
        }
      });

      return cleanup;
    } catch (error) {
      console.error("Failed to initialize provider:", error);
    }
  }, []);

  /**
   * Initialize contract and fetch user data when address changes
   */
  useEffect(() => {
    if (!provider || !address) return;

    const initContract = async () => {
      setLoading(true);
      try {
        // Create contract instance
        const _contract = await createContractInstance(provider);
        setContract(_contract);

        // Check user roles in parallel
        const [adminRole, verifierRole] = await Promise.all([isAdmin(_contract, address), isVerifier(_contract, address)]);

        // Determine user role
        if (adminRole) {
          setUserRole("ADMIN");
        } else if (verifierRole) {
          setUserRole("VERIFIER");
        } else {
          setUserRole("VOTER");
        }

        // Fetch voter info
        const voterInfo = await getVoterInfo(_contract, address);
        setIsRegistered(voterInfo.isRegistered);
        setHasVoted(voterInfo.hasVoted);
      } catch (error) {
        console.error("Failed to initialize contract:", error);
      } finally {
        setLoading(false);
      }
    };

    initContract();
  }, [provider, address, refreshTrigger]);

  /**
   * Fetch candidates when contract is available
   */
  useEffect(() => {
    if (!contract) return;

    const loadCandidates = async () => {
      try {
        const data = await fetchCandidates(contract);
        setCandidates(data);
      } catch (error) {
        console.error("Failed to fetch candidates:", error);
      }
    };

    loadCandidates();
  }, [contract, refreshTrigger]);

  /**
   * Connect wallet - Request account access from MetaMask
   */
  const connectWallet = useCallback(async () => {
    try {
      if (!provider) {
        const _provider = createProvider();
        setProvider(_provider);
        await _provider.send("eth_requestAccounts", []);
        const signer = await _provider.getSigner();
        const addr = await signer.getAddress();
        setAddress(addr);
      } else {
        await provider.send("eth_requestAccounts", []);
        const signer = await provider.getSigner();
        const addr = await signer.getAddress();
        setAddress(addr);
      }
    } catch (error) {
      console.error("Wallet connection failed:", error);
      throw new Error("Koneksi wallet dibatalkan atau terjadi kesalahan.");
    }
  }, [provider]);

  /**
   * Disconnect wallet - Reset all state
   */
  const disconnectWallet = useCallback(() => {
    setAddress(null);
    setContract(null);
    setUserRole("GUEST");
    setIsRegistered(false);
    setHasVoted(false);
    setCandidates([]);
  }, []);

  /**
   * Vote for a candidate
   * @param {number} candidateId - ID of candidate to vote for
   * @returns {Promise<boolean>} True if vote was successful
   */
  const vote = useCallback(
    async (candidateId: number): Promise<boolean> => {
      if (!contract) throw new Error("Contract not initialized");

      setLoading(true);
      try {
        await castVote(contract, candidateId);
        // Refresh data after successful vote
        setRefreshTrigger((prev) => prev + 1);
        return true;
      } finally {
        setLoading(false);
      }
    },
    [contract]
  );

  /**
   * Register a new voter (verifier/admin only)
   * @param {string} voterAddress - Address of voter to register
   * @returns {Promise<boolean>} True if registration was successful
   */
  const registerVoter = useCallback(
    async (voterAddress: string): Promise<boolean> => {
      if (!contract) throw new Error("Contract not initialized");

      setLoading(true);
      try {
        await registerVoterService(contract, voterAddress);
        return true;
      } finally {
        setLoading(false);
      }
    },
    [contract]
  );

  /**
   * Add a new candidate (admin only)
   * @param {string} name - Candidate name
   * @param {string} vision - Candidate vision/mission
   * @returns {Promise<boolean>} True if candidate was added
   */
  const addCandidate = useCallback(
    async (name: string, vision: string): Promise<boolean> => {
      if (!contract) throw new Error("Contract not initialized");

      setLoading(true);
      try {
        await addCandidateService(contract, name, vision);
        // Refresh data after adding candidate
        setRefreshTrigger((prev) => prev + 1);
        return true;
      } finally {
        setLoading(false);
      }
    },
    [contract]
  );

  /**
   * Manually refresh all data from blockchain
   */
  const refreshData = useCallback(() => {
    setRefreshTrigger((prev) => prev + 1);
  }, []);

  return {
    // State
    address,
    userRole,
    candidates,
    isRegistered,
    hasVoted,
    loading,
    ethersLoaded: true, // Always true since we're using package, not CDN

    // Actions
    connectWallet,
    disconnectWallet,
    vote,
    registerVoter,
    addCandidate,
    refreshData,
  };
}
