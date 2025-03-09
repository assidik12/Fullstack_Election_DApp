// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

contract Voter {
    
    // Define the Candidate struct
    struct Candidate {
        string username;
        string candidateId; // Consider using uint instead of string for gas optimization
        uint votes; // total votes for this candidate
    }
 
    struct User {
        string username;
        string email;
        bool hasVoted;
        uint votedFor; // Track which candidate they voted for
    }

    address public committee;  // The address of the committee
    
    mapping(address => User) public users; // List of users by their Ethereum address
    mapping(uint => Candidate) public candidates; // List of candidates
    mapping(address => bool) public registeredUsers; // Track registered users

    uint public totalCandidates; // Total number of candidates
    uint public totalRegisteredUsers; // Total number of registered users

    // Events
    event VoteSubmitted(address indexed voter, uint indexed candidateId);
    event CandidateAdded(uint indexed candidateId, string username);
    event UserRegistered(address indexed userAddress, string username);

    constructor() {
        committee = msg.sender; // Address of the committee who first deploys the contract
    }

    modifier onlyCommittee() {
        require(msg.sender == committee, "Not authorized: Committee only");
        _;
    }

    modifier onlyRegisteredUser() {
        require(registeredUsers[msg.sender], "Not registered: Please register first");
        _;
    }

    function getCommittee() public view returns (address) {
        return committee;
    }

    function addCandidate(string memory _username, string memory _candidateId) public onlyCommittee returns (string memory) {
        totalCandidates++;
        candidates[totalCandidates] = Candidate(_username, _candidateId, 0);
        
        emit CandidateAdded(totalCandidates, _username);
        return "Candidate added successfully";
    }

    function viewCandidates() public view returns (Candidate[] memory) {
        Candidate[] memory candidatesArray = new Candidate[](totalCandidates);
        for (uint i = 1; i <= totalCandidates; i++) {
            candidatesArray[i - 1] = candidates[i];
        }
        return candidatesArray;
    }

    function vote(uint _candidateId) public onlyRegisteredUser {
        // Check if the candidate exists
        require(_candidateId > 0 && _candidateId <= totalCandidates, "Invalid candidate");
        
        // Check if user has already voted
        require(!users[msg.sender].hasVoted, "Already voted");
        
        // Update the user's voting status
        users[msg.sender].hasVoted = true;
        users[msg.sender].votedFor = _candidateId;
        
        // Increment candidate votes
        candidates[_candidateId].votes++;
        
        emit VoteSubmitted(msg.sender, _candidateId);
    }

    function registerUser(string memory _username, string memory _email) public {
        // Check if the address is already registered
        require(!registeredUsers[msg.sender], "Address already registered");
        
        // Register the user
        users[msg.sender] = User({
            username: _username,
            email: _email,
            hasVoted: false,
            votedFor: 0
        });
        
        registeredUsers[msg.sender] = true;
        totalRegisteredUsers++;
        
        emit UserRegistered(msg.sender, _username);
    }

    // Get user info
    function getUserInfo() public view returns (string memory username, string memory email, bool hasVoted, uint votedFor) {
        require(registeredUsers[msg.sender], "User not registered");
        User memory user = users[msg.sender];
        return (user.username, user.email, user.hasVoted, user.votedFor);
    }

    // Check if an address has voted
    function hasUserVoted(address _user) public view returns (bool) {
        return users[_user].hasVoted;
    }

    // Get total vote count
    function getTotalVotes() public view returns (uint) {
        uint totalVotesCast = 0;
        for (uint i = 1; i <= totalCandidates; i++) {
            totalVotesCast += candidates[i].votes;
        }
        return totalVotesCast;
    }
}