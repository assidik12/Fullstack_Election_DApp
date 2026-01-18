# Campus Election - Blockchain Voting DApp

Aplikasi pemilihan umum berbasis blockchain menggunakan **Next.js**, **TypeScript**, dan **Ethers.js v6**.

## 📁 Struktur Folder (Clean Architecture)

```
frontend/app/
├── config/
│   └── contract.ts          # Konfigurasi smart contract (address, ABI, roles)
├── hooks/
│   ├── useElection.ts       # Hook utama untuk blockchain interactions
│   └── useToast.ts          # Hook untuk notifikasi toast
├── services/
│   └── contract.ts          # Service layer untuk operasi smart contract
├── types/
│   ├── ethers.ts            # Type definitions untuk ethers.js
│   └── user.ts              # Type definitions untuk user & candidate
├── utils/
│   └── blockchain.ts        # Utility functions untuk blockchain
└── page.tsx                 # Main UI component
```

## 🎨 Separation of Concerns

### 1. **Config Layer** (`config/`)

- **Tanggung jawab**: Menyimpan konstanta dan konfigurasi
- **File**: `contract.ts`
- **Isi**: Contract address, ABI, role identifiers

### 2. **Types Layer** (`types/`)

- **Tanggung jawab**: Definisi TypeScript interfaces
- **File**:
  - `ethers.ts` - Types untuk ethers.js & blockchain
  - `user.ts` - Types untuk aplikasi (User, Candidate, dll)

### 3. **Utils Layer** (`utils/`)

- **Tanggung jawab**: Helper functions yang reusable
- **File**: `blockchain.ts`
- **Fungsi**:
  - `createProvider()` - Buat ethers provider
  - `createContractInstance()` - Inisialisasi contract
  - `isAdmin()`, `isVerifier()` - Check user roles
  - `getVoterInfo()` - Ambil data voter
  - `onAccountsChanged()` - Event listener untuk wallet changes

### 4. **Services Layer** (`services/`)

- **Tanggung jawab**: Business logic untuk blockchain operations
- **File**: `contract.ts`
- **Fungsi**:
  - `fetchCandidates()` - Fetch semua kandidat
  - `castVote()` - Vote untuk kandidat
  - `registerVoter()` - Daftarkan voter baru
  - `addCandidate()` - Tambah kandidat baru
  - Error handling yang comprehensive

### 5. **Hooks Layer** (`hooks/`)

- **Tanggung jawab**: React hooks untuk state management
- **File**:
  - `useElection.ts` - Main hook dengan semua blockchain logic
  - `useToast.ts` - Toast notification management

### 6. **UI Layer** (`page.tsx`)

- **Tanggung jawab**: Presentational components only
- **Komponen**:
  - `Navbar` - Navigation bar dengan wallet info
  - `CandidateCard` - Card untuk setiap kandidat
  - `ToastContainer` - Toast notifications
  - `AdminDashboard` - Panel untuk admin
  - `VerifierDashboard` - Panel untuk verifier

---

## 🔧 Instalasi & Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

Dependencies yang perlu:

- `ethers@^6.13.0` - Blockchain library
- `lucide-react` - Icons
- Next.js, React, TypeScript (sudah ada)

### 2. Update Contract Address

Edit file `app/config/contract.ts`:

```typescript
export const CONTRACT_ADDRESS = "0xYourDeployedContractAddress";
```

### 3. Jalankan Development Server

```bash
npm run dev
```

Buka http://localhost:3000

---

## 📝 Penggunaan

### Connect Wallet

```tsx
const election = useElection();

// Connect
await election.connectWallet();

// Disconnect
election.disconnectWallet();
```

### Vote untuk Kandidat

```tsx
try {
  await election.vote(candidateId);
  console.log("Vote berhasil!");
} catch (error) {
  console.error(error.message);
}
```

### Register Voter (Verifier/Admin only)

```tsx
await election.registerVoter("0xVoterAddress...");
```

### Add Candidate (Admin only)

```tsx
await election.addCandidate("Nama Kandidat", "Visi Misi");
```

---

## 🏗️ Code Quality Features

### ✅ TypeScript Strict Mode

- **Tidak ada `any` types**
- Semua function parameter & return types didefinisikan
- Proper error handling dengan type guards

### ✅ Comprehensive Documentation

- JSDoc comments di setiap function
- Type definitions dengan penjelasan
- README yang lengkap

### ✅ Error Handling

- User-friendly error messages
- Blockchain error parsing
- Try-catch di semua async operations

### ✅ Performance Optimization

- `useCallback` untuk prevent re-renders
- Parallel fetching dengan `Promise.all()`
- Efficient state management

### ✅ Clean Code Principles

- Single Responsibility Principle
- DRY (Don't Repeat Yourself)
- Clear naming conventions
- Separation of concerns

---

## 🔐 Security Considerations

1. **Private Keys**: Never store private keys di frontend
2. **Input Validation**: Validate address format sebelum transaction
3. **Error Messages**: Jangan expose sensitive info di error messages
4. **Gas Estimation**: User bisa preview gas cost sebelum confirm

---

## 🚀 Best Practices Implemented

### 1. **Modular Architecture**

- Setiap concern dipisah ke file berbeda
- Easy to test & maintain
- Scalable untuk future features

### 2. **Type Safety**

- Full TypeScript coverage
- No runtime type errors
- Autocomplete di IDE

### 3. **State Management**

- Centralized di `useElection` hook
- Predictable state updates
- Easy debugging

### 4. **Error Handling**

- Graceful error messages
- User-friendly feedback
- Console logging untuk debugging

### 5. **Code Reusability**

- Utility functions yang reusable
- Custom hooks yang composable
- Service layer yang testable

---

## 📚 File Documentation

### `config/contract.ts`

Konfigurasi smart contract yang digunakan aplikasi.

### `types/ethers.ts`

Type definitions untuk ethers.js library.

### `types/user.ts`

Type definitions untuk user roles, candidates, dan election hook.

### `utils/blockchain.ts`

Utility functions untuk:

- Provider creation
- Contract initialization
- Role checking
- Event listeners

### `services/contract.ts`

Service layer untuk semua blockchain operations dengan error handling.

### `hooks/useElection.ts`

Main custom hook yang menggabungkan semua blockchain logic:

- Wallet connection
- Contract interactions
- State management

### `hooks/useToast.ts`

Simple hook untuk toast notifications dengan auto-hide.

### `page.tsx`

Main UI component dengan:

- Navigation bar
- Candidate cards
- Admin/Verifier panels
- Toast notifications

---

## 🎯 Next Steps

1. **Testing**: Tambahkan unit tests untuk services & hooks
2. **Loading States**: Improve UX dengan skeleton loaders
3. **Caching**: Implement React Query untuk data caching
4. **Optimistic Updates**: Update UI sebelum transaction confirmed
5. **Network Detection**: Auto-detect dan switch network
6. **Transaction History**: Show user's past transactions
7. **Mobile Responsive**: Improve mobile UX

---

## 📞 Support

Jika ada pertanyaan atau issue, silakan buat issue di repository.

**Happy Coding! 🚀**
