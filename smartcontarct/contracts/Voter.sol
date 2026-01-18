// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title CampusElection
 * @dev Sistem voting terdesentralisasi dengan hierarki Kampus Pusat - Cabang.
 * Security: Anti-Sybil (Whitelisting), RBAC, ReentrancyGuard, Time-Lock.
 */
contract CampusElection is AccessControl, ReentrancyGuard {
    
    // --- ROLES ---
    bytes32 public constant VERIFIER_ROLE = keccak256("VERIFIER_ROLE");

    // --- STRUCTS ---
    struct Candidate {
        uint256 id;
        string name;
        string visionCid;
        uint256 voteCount;
    }

    struct VoterInfo {
        bool isRegistered;
        bool hasVoted;
        uint256 votedCandidateId;
    }

    // --- STATE VARIABLES ---
    mapping(address => VoterInfo) public voters;
    mapping(uint256 => Candidate) public candidates;
    uint256 public totalCandidates;
    uint256 public totalVotes;

    uint256 public electionStartTime;
    uint256 public electionEndTime;

    // --- EVENTS ---
    event ElectionScheduled(uint256 startTime, uint256 endTime);
    event VoterRegistered(address indexed voter, address indexed verifier);
    event VoteCast(address indexed voter, uint256 indexed candidateId);
    event CandidateAdded(uint256 indexed candidateId, string name);

    // --- ERRORS ---
    error ElectionNotActive();
    error ElectionEnded();
    error ElectionNotStarted();
    error AlreadyRegistered();
    error NotRegistered();
    error AlreadyVoted();
    error InvalidCandidate();

    constructor(uint256 _startTime, uint256 _endTime) {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(VERIFIER_ROLE, msg.sender);

        require(_startTime < _endTime, "Invalid time range");
        electionStartTime = _startTime;
        electionEndTime = _endTime;
        
        emit ElectionScheduled(_startTime, _endTime);
    }

    modifier onlyDuringElection() {
        if (block.timestamp < electionStartTime) revert ElectionNotStarted();
        if (block.timestamp > electionEndTime) revert ElectionEnded();
        _;
    }

    // --- ADMIN FUNCTIONS ---
    function addBranchCommittee(address _committeeAddress) external onlyRole(DEFAULT_ADMIN_ROLE) {
        grantRole(VERIFIER_ROLE, _committeeAddress);
    }

    function addCandidate(string memory _name, string memory _visionCid) external onlyRole(DEFAULT_ADMIN_ROLE) {
        totalCandidates++;
        candidates[totalCandidates] = Candidate({
            id: totalCandidates,
            name: _name,
            visionCid: _visionCid,
            voteCount: 0
        });
        emit CandidateAdded(totalCandidates, _name);
    }

    // --- COMMITTEE FUNCTIONS ---
    function registerVoter(address _voterAddress) external onlyRole(VERIFIER_ROLE) {
        if (voters[_voterAddress].isRegistered) revert AlreadyRegistered();

        voters[_voterAddress].isRegistered = true;
        emit VoterRegistered(_voterAddress, msg.sender);
    }

    function batchRegisterVoters(address[] calldata _voterAddresses) external onlyRole(VERIFIER_ROLE) {
        for (uint256 i = 0; i < _voterAddresses.length; i++) {
            if (!voters[_voterAddresses[i]].isRegistered) {
                voters[_voterAddresses[i]].isRegistered = true;
                emit VoterRegistered(_voterAddresses[i], msg.sender);
            }
        }
    }

    // --- USER FUNCTIONS ---
    function vote(uint256 _candidateId) external onlyDuringElection nonReentrant {
        VoterInfo storage sender = voters[msg.sender];

        if (!sender.isRegistered) revert NotRegistered();
        if (sender.hasVoted) revert AlreadyVoted();
        if (_candidateId == 0 || _candidateId > totalCandidates) revert InvalidCandidate();

        sender.hasVoted = true;
        sender.votedCandidateId = _candidateId;

        candidates[_candidateId].voteCount++;
        totalVotes++;

        emit VoteCast(msg.sender, _candidateId);
    }

    // --- VIEW FUNCTIONS ---
    function getCandidate(uint256 _candidateId) external view returns (Candidate memory) {
        return candidates[_candidateId];
    }

    /** * @dev ONE-STOP-SHOP FUNCTION untuk Frontend.
     * Mengembalikan status role user dalam satu kali panggil.
     * Hemat gas (karena view) dan mempercepat loading UI.
     */
    function getRoleStatus(address _account) external view returns (
        bool isAdmin, 
        bool isVerifier, 
        bool isRegisteredVoter, 
        bool hasVoted
    ) {
        isAdmin = hasRole(DEFAULT_ADMIN_ROLE, _account);
        isVerifier = hasRole(VERIFIER_ROLE, _account);
        
        VoterInfo memory v = voters[_account];
        isRegisteredVoter = v.isRegistered;
        hasVoted = v.hasVoted;
    }
}