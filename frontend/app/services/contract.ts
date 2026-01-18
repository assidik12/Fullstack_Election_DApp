/**
 * Smart Contract service layer for blockchain interactions
 * @module services/contract
 */

import type { ContractInstance } from "../types/ethers";
import type { Candidate } from "../types/user";

/**
 * Fetch all candidates from smart contract
 * @param {ContractInstance} contract - Smart contract instance
 * @returns {Promise<Candidate[]>} Array of candidates with their data
 */
export async function fetchCandidates(contract: ContractInstance): Promise<Candidate[]> {
  try {
    const totalBn = await contract.totalCandidates();
    const total = Number(totalBn);

    const candidates: Candidate[] = [];

    // Fetch all candidates in parallel for better performance
    const promises = [];
    for (let i = 1; i <= total; i++) {
      promises.push(contract.candidates(i));
    }

    const results = await Promise.all(promises);

    results.forEach((c) => {
      candidates.push({
        id: Number(c[0]),
        name: String(c[1]),
        vision: String(c[2]),
        voteCount: Number(c[3]),
        ipfsImage: `https://api.dicebear.com/7.x/avataaars/svg?seed=${c[1]}`,
      });
    });

    return candidates;
  } catch (error) {
    console.error("Error fetching candidates:", error);
    throw new Error("Failed to fetch candidates from blockchain");
  }
}

/**
 * Cast a vote for a candidate
 * @param {ContractInstance} contract - Smart contract instance
 * @param {number} candidateId - ID of candidate to vote for
 * @returns {Promise<string>} Transaction hash
 */
export async function castVote(contract: ContractInstance, candidateId: number): Promise<string> {
  try {
    const tx = await contract.vote(candidateId);
    await tx.wait();
    return tx.hash;
  } catch (error: unknown) {
    // Handle specific blockchain errors
    const errorMessage = getBlockchainErrorMessage(error);
    throw new Error(errorMessage);
  }
}

/**
 * Register a new voter (verifier/admin only)
 * @param {ContractInstance} contract - Smart contract instance
 * @param {string} voterAddress - Address of voter to register
 * @returns {Promise<string>} Transaction hash
 */
export async function registerVoter(contract: ContractInstance, voterAddress: string): Promise<string> {
  try {
    // ✅ Validate address format first
    if (!voterAddress || !voterAddress.match(/^0x[a-fA-F0-9]{40}$/)) {
      throw new Error("Alamat wallet tidak valid");
    }

    // // ✅ Estimate gas first to catch reverts early
    // try {
    //   await contract.registerVoter.estimateGas(voterAddress);
    // } catch (estimateError) {
    //   // If gas estimation fails, the transaction will revert
    //   throw estimateError;
    // }

    const tx = await contract.registerVoter(voterAddress);
    await tx.wait();
    return tx.hash;
  } catch (error: unknown) {
    const errorMessage = getBlockchainErrorMessage(error);
    throw new Error(errorMessage);
  }
}

/**
 * Add a new candidate (admin only)
 * @param {ContractInstance} contract - Smart contract instance
 * @param {string} name - Candidate name
 * @param {string} vision - Candidate vision/mission
 * @returns {Promise<string>} Transaction hash
 */
export async function addCandidate(contract: ContractInstance, name: string, vision: string): Promise<string> {
  try {
    // ✅ Validate inputs
    if (!name?.trim() || !vision?.trim()) {
      throw new Error("Nama dan visi kandidat tidak boleh kosong");
    }

    // ✅ Estimate gas first
    try {
      await contract.addCandidate.estimateGas(name, vision);
    } catch (estimateError) {
      throw estimateError;
    }

    const tx = await contract.addCandidate(name, vision);
    await tx.wait();
    return tx.hash;
  } catch (error: unknown) {
    const errorMessage = getBlockchainErrorMessage(error);
    throw new Error(errorMessage);
  }
}

/**
 * Parse blockchain error and return user-friendly message
 * @param {unknown} error - Error from blockchain transaction
 * @returns {string} User-friendly error message
 */
function getBlockchainErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    const message = error.message.toLowerCase();

    // ✅ Common Solidity revert reasons
    if (message.includes("alreadyvoted")) {
      return "Anda sudah pernah memilih!";
    }
    if (message.includes("notregistered") || message.includes("not registered")) {
      return "Anda belum terdaftar sebagai pemilih.";
    }
    if (message.includes("alreadyregistered") || message.includes("already registered")) {
      return "Pemilih sudah terdaftar sebelumnya.";
    }
    if (message.includes("invalidcandidate") || message.includes("invalid candidate")) {
      return "Kandidat tidak valid.";
    }
    if (message.includes("electionnotstarted") || message.includes("not started")) {
      return "Pemilihan belum dimulai.";
    }
    if (message.includes("electionended") || message.includes("ended")) {
      return "Pemilihan sudah berakhir.";
    }

    // ✅ Access Control errors
    if (message.includes("accesscontrol") || message.includes("missing role") || message.includes("unauthorized") || message.includes("only admin") || message.includes("only verifier")) {
      return "Anda tidak memiliki akses untuk operasi ini.";
    }

    // ✅ User action errors
    if (message.includes("user rejected") || message.includes("user denied")) {
      return "Transaksi dibatalkan oleh pengguna.";
    }
    if (message.includes("insufficient funds")) {
      return "Saldo tidak mencukupi untuk gas fee.";
    }

    // ✅ Network errors
    if (message.includes("network") || message.includes("timeout")) {
      return "Koneksi ke blockchain gagal. Coba lagi.";
    }

    // ✅ Internal JSON-RPC errors (contract revert tanpa message)
    if (message.includes("internal json-rpc error")) {
      return "Transaksi ditolak oleh smart contract. Periksa hak akses Anda.";
    }

    // ✅ Check for reason property (ethers v6)
    if ("reason" in error && typeof (error as { reason: string }).reason === "string") {
      return (error as { reason: string }).reason;
    }

    // ✅ Check for data property (custom error)
    if ("data" in error && typeof (error as { data: { message?: string } }).data === "object") {
      const data = (error as { data: { message?: string } }).data;
      if (data.message) {
        return data.message;
      }
    }

    return error.message;
  }

  return "Terjadi kesalahan pada transaksi blockchain.";
}
