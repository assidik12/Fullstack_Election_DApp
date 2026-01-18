# 🗳️ Fullstack Election DApp

> A decentralized voting application built on Ethereum blockchain for secure and transparent campus elections.

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![Ethereum](https://img.shields.io/badge/Ethereum-Blockchain-blue)](https://ethereum.org/)
[![Solidity](https://img.shields.io/badge/Solidity-Smart%20Contracts-363636)](https://soliditylang.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-100%25-3178c6)](https://typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Getting Started](#-getting-started)
- [Smart Contract](#-smart-contract)
- [Frontend](#-frontend)
- [API Reference](#-api-reference)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

## 🎯 Overview

Campus Election DApp is a blockchain-based voting system that ensures:

- **🔒 Security**: Votes are immutable and tamper-proof
- **🌐 Transparency**: All transactions are publicly verifiable
- **🚫 No Double Voting**: Smart contract prevents duplicate votes
- **👥 Role-based Access**: Admin can manage candidates and voters
- **📊 Real-time Results**: Live vote counting and statistics

## ✨ Features

### For Voters

- 🆔 Secure wallet connection (MetaMask)
- 🗳️ Cast votes for candidates
- 📋 View candidate profiles and visions
- 📊 Real-time election results
- 🔍 Verify vote transactions

### For Administrators

- 👤 Register new voters
- 🧑‍🎓 Add/manage candidates
- 📈 Monitor election statistics
- 🔧 Contract management tools

### Technical Features

- ⚡ **Performance**: Parallel data fetching
- 🛡️ **Type Safety**: 100% TypeScript coverage
- 🎨 **UI/UX**: Responsive design with Tailwind CSS
- 🔄 **Real-time**: Auto-refresh election data
- 📱 **Mobile**: Mobile-first responsive design

## 🛠️ Tech Stack

### Frontend

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Blockchain**: ethers.js v6
- **State Management**: React Hooks + Custom Hooks
- **UI Components**: Headless UI

### Backend/Blockchain

- **Smart Contracts**: Solidity
- **Network**: Ethereum (Sepolia Testnet)
- **Development**: Hardhat/Truffle
- **Wallet**: MetaMask integration

### DevOps & Tools

- **Package Manager**: npm
- **Code Quality**: ESLint + Prettier
- **Version Control**: Git
- **Deployment**: Vercel (Frontend)

## 🏗️ Architecture

```
Campus Election DApp
├── Smart Contract Layer
│   ├── Election.sol          # Main election contract
│   ├── Voter management      # Registration & validation
│   └── Vote counting         # Secure vote tallying
│
├── Service Layer
│   ├── contract.ts           # Blockchain interactions
│   ├── blockchain.ts         # Utility functions
│   └── error-handling.ts     # Error management
│
├── Frontend Layer
│   ├── Next.js App Router    # Modern React framework
│   ├── Custom Hooks          # State management
│   ├── TypeScript            # Type safety
│   └── Tailwind CSS          # Styling
│
└── Configuration
    ├── Contract config       # Network settings
    ├── Environment vars      # Deployment config
    └── Type definitions      # TypeScript types
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- MetaMask browser extension
- Git

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/yourusername/campus-election-dapp.git
cd campus-election-dapp
```

2. **Install dependencies**

```bash
npm install
```

3. **Environment setup**

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_CONTRACT_ADDRESS=0x...
NEXT_PUBLIC_NETWORK_ID=11155111
```

4. **Update contract configuration**

```typescript
// app/config/contract.ts
export const CONTRACT_ADDRESS = "0xYourContractAddress";
export const NETWORK_CONFIG = {
  chainId: "0xaa36a7", // Sepolia
  chainName: "Sepolia Test Network",
};
```

5. **Run development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quick Setup Checklist

- [ ] Node.js installed
- [ ] MetaMask configured
- [ ] Contract deployed
- [ ] Environment variables set
- [ ] Dependencies installed
- [ ] Development server running

## 📜 Smart Contract

### Contract Overview

The `Election.sol` smart contract manages:

- **Voter Registration**: Admin-controlled voter registration
- **Candidate Management**: Add candidates with names and visions
- **Vote Casting**: Secure voting with duplicate prevention
- **Result Calculation**: Transparent vote counting

### Key Functions

```solidity
// Voter management
function registerVoter(address _voter) external onlyAdmin
function isRegistered(address _voter) external view returns (bool)

// Candidate management
function addCandidate(string memory _name, string memory _vision) external onlyAdmin
function getCandidateCount() external view returns (uint256)

// Voting
function vote(uint256 _candidateId) external onlyRegistered
function hasVoted(address _voter) external view returns (bool)

// Results
function getResults() external view returns (uint256[] memory)
```

### Deployment

1. **Install Hardhat**

```bash
npm install --save-dev hardhat
```

2. **Deploy to Sepolia**

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

3. **Verify contract**

```bash
npx hardhat verify --network sepolia DEPLOYED_CONTRACT_ADDRESS
```

## 💻 Frontend

### Project Structure

```
app/
├── config/
│   └── contract.ts         # Contract configuration
├── types/
│   ├── ethers.ts          # Blockchain types
│   └── user.ts            # Application types
├── utils/
│   └── blockchain.ts      # Utility functions
├── services/
│   └── contract.ts        # Business logic
├── hooks/
│   ├── useElection.ts     # Election state management
│   └── useToast.ts        # UI notifications
├── components/
│   ├── VotingCard.tsx     # Voting interface
│   ├── ResultsChart.tsx   # Results visualization
│   └── WalletConnect.tsx  # Wallet connection
└── page.tsx               # Main application
```

### Key Hooks

#### `useElection` Hook

```typescript
const {
  // State
  candidates,
  results,
  isLoading,

  // Actions
  connectWallet,
  vote,
  registerVoter,
  addCandidate,
} = useElection();
```

#### Usage Example

```typescript
import { useElection } from "./hooks/useElection";

export default function VotingApp() {
  const { candidates, vote, connectWallet } = useElection();

  return (
    <div>
      <button onClick={connectWallet}>Connect Wallet</button>

      {candidates.map((candidate) => (
        <div key={candidate.id}>
          <h3>{candidate.name}</h3>
          <button onClick={() => vote(candidate.id)}>Vote</button>
        </div>
      ))}
    </div>
  );
}
```

## 📚 API Reference

### Contract Service Methods

#### `fetchCandidates(contract: ContractInstance): Promise<Candidate[]>`

Fetch all candidates from the smart contract.

#### `castVote(contract: ContractInstance, candidateId: number): Promise<void>`

Cast a vote for the specified candidate.

#### `registerVoter(contract: ContractInstance, voterAddress: string): Promise<void>`

Register a new voter (admin only).

#### `addCandidate(contract: ContractInstance, name: string, vision: string): Promise<void>`

Add a new candidate (admin only).

### Error Handling

The application provides user-friendly error messages for common blockchain errors:

```typescript
// Example error messages
"Anda sudah pernah memilih!"; // Already voted
"Anda belum terdaftar sebagai pemilih."; // Not registered
"Kandidat tidak ditemukan."; // Candidate not found
```

## 🧪 Testing

### Running Tests

```bash
# Frontend tests
npm run test

# Smart contract tests
npx hardhat test

# Coverage report
npm run test:coverage
```

### Test Structure

```
tests/
├── contracts/
│   ├── Election.test.js     # Contract unit tests
│   └── integration.test.js  # Integration tests
└── frontend/
    ├── hooks.test.tsx       # Hook tests
    └── components.test.tsx  # Component tests
```

## 🚀 Deployment

### Frontend Deployment (Vercel)

1. **Connect to Vercel**

```bash
npm install -g vercel
vercel login
```

2. **Deploy**

```bash
vercel --prod
```

3. **Environment Variables**
   Set in Vercel dashboard:

- `NEXT_PUBLIC_CONTRACT_ADDRESS`
- `NEXT_PUBLIC_NETWORK_ID`

### Smart Contract Deployment

1. **Sepolia Testnet**

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

2. **Mainnet** (Production)

```bash
npx hardhat run scripts/deploy.js --network mainnet
```

### Environment Configuration

```env
# .env.local
NEXT_PUBLIC_CONTRACT_ADDRESS=0x...
NEXT_PUBLIC_NETWORK_ID=11155111
NEXT_PUBLIC_APP_NAME="Campus Election DApp"
```

## 🤝 Contributing

We welcome contributions! Please follow these steps:

### Development Workflow

1. **Fork the repository**
2. **Create a feature branch**

```bash
git checkout -b feature/amazing-feature
```

3. **Make your changes**
4. **Add tests for new features**
5. **Run the test suite**

```bash
npm run test
npm run lint
```

6. **Commit your changes**

```bash
git commit -m 'Add amazing feature'
```

7. **Push to your branch**

```bash
git push origin feature/amazing-feature
```

8. **Open a Pull Request**

### Code Standards

- Use TypeScript for type safety
- Follow ESLint configuration
- Write tests for new features
- Document all public functions
- Use conventional commit messages

### Issue Templates

When reporting issues, please include:

- Browser and version
- MetaMask version
- Network being used
- Steps to reproduce
- Expected vs actual behavior

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Ethereum Foundation** - For the blockchain infrastructure
- **Next.js Team** - For the amazing React framework
- **ethers.js** - For blockchain interaction library
- **Tailwind CSS** - For utility-first CSS framework

## 📞 Support

- 📧 **Email**: your-email@example.com
- 🐛 **Issues**: [GitHub Issues](https://github.com/assidik12/Fullstack_Election_DApp/issues)

## 🗺️ Roadmap

### Phase 1 - Core Features ✅

- [x] Smart contract development
- [x] Basic voting functionality
- [x] Wallet integration
- [x] Frontend interface

### Phase 2 - Enhanced Features 🚧

- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] Mobile app development
- [ ] Email notifications

### Phase 3 - Scale & Optimize 📋

- [ ] Layer 2 integration (Polygon)
- [ ] IPFS for candidate data
- [ ] Advanced security audits
- [ ] Performance optimizations

---

**Built with ❤️ for transparent and secure campus elections**

> ⭐ Star this repository if you found it helpful!
