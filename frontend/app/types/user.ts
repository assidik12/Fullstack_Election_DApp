/**
 * User and application-level type definitions
 * @module types/user
 */

/**
 * User role in the election system
 */
export type Role = "GUEST" | "VOTER" | "VERIFIER" | "ADMIN";

/**
 * Candidate information from blockchain
 */
export interface Candidate {
  id: number;
  name: string;
  vision: string;
  voteCount: number;
  ipfsImage: string;
}

/**
 * Election hook return type with all blockchain interactions
 */
export interface ElectionHook {
  // State
  address: string | null;
  userRole: Role;
  candidates: Candidate[];
  isRegistered: boolean;
  hasVoted: boolean;
  loading: boolean;
  ethersLoaded: boolean;

  // Actions
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  vote: (candidateId: number) => Promise<boolean>;
  registerVoter: (voterAddress: string) => Promise<boolean>;
  addCandidate: (name: string, vision: string) => Promise<boolean>;
  refreshData: () => void;
}
