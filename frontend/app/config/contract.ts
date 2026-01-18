/**
 * Smart Contract configuration and constants
 * @module config/contract
 */

/**
 * Deployed smart contract address
 * TODO: Update this with your deployed contract address
 */
export const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

/**
 * Smart Contract ABI (Application Binary Interface)
 * Defines all available functions and events
 */
export const CONTRACT_ABI = [
  // Read-only functions (view)
  "function candidates(uint256) view returns (uint256 id, string name, string visionCid, uint256 voteCount)",
  "function voters(address) view returns (bool isRegistered, bool hasVoted, uint256 votedCandidateId)",
  "function totalCandidates() view returns (uint256)",
  "function electionStartTime() view returns (uint256)",
  "function electionEndTime() view returns (uint256)",
  "function hasRole(bytes32 role, address account) view returns (bool)",

  // Write functions (state-changing)
  "function vote(uint256 _candidateId)",
  "function registerVoter(address _voterAddress)",
  "function addCandidate(string _name, string _visionCid)",

  // Events
  "event VoteCast(address indexed voter, uint256 indexed candidateId)",
  "event VoterRegistered(address indexed voter, address indexed verifier)",
];

/**
 * Role identifiers (keccak256 hash of role names)
 */
export const ROLES = {
  /** Default admin role (all zeros) */
  DEFAULT_ADMIN: "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266",
  /** Verifier role name for hashing */
  VERIFIER: "0x70997970C51812dc3A010C7d01b50e0d17dc79C8",
} as const;
