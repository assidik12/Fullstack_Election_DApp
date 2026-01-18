import { Candidate } from "./user";

export interface ElectionState {
  candidates: Candidate[];
  hasVoted: Record<string, boolean>; // mapping address -> boolean
  isRegistered: Record<string, boolean>; // mapping address -> boolean
  isOpen: boolean;
}
