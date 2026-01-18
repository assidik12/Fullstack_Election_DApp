# 🚀 Quick Start Guide - Campus Election DApp

## Prerequisites

- Node.js v18+ installed
- MetaMask browser extension
- Smart contract sudah di-deploy ke blockchain

---

## 📦 Step-by-Step Installation

### 1. Install Dependencies

```bash
cd frontend
npm install
```

Ini akan install semua dependencies termasuk:

- `ethers@^6.13.0` - Blockchain library (NEW! Mengganti CDN)
- Next.js, React, TypeScript
- Lucide React untuk icons

### 2. Configure Smart Contract

Edit file `app/config/contract.ts`:

```typescript
export const CONTRACT_ADDRESS = "0xYourDeployedContractAddressHere";
```

**Cara mendapatkan contract address:**

1. Deploy smart contract ke network (Hardhat local / testnet / mainnet)
2. Copy address dari deployment logs
3. Paste ke `CONTRACT_ADDRESS`

### 3. Verify ABI Matches

Pastikan ABI di `app/config/contract.ts` match dengan smart contract Anda.

Jika ada perubahan di Solidity contract, update array `CONTRACT_ABI`.

### 4. Run Development Server

```bash
npm run dev
```

Buka browser: http://localhost:3000

---

## 🔌 Connect MetaMask

### First Time Setup:

1. Install MetaMask extension
2. Create/Import wallet
3. Add network yang sama dengan deployed contract:
   - **Hardhat Local**: RPC `http://localhost:8545`, Chain ID `31337`
   - **Sepolia Testnet**: Use default Sepolia settings
   - **Polygon Mumbai**: Add custom network

### Connect di Aplikasi:

1. Klik tombol **"Connect Wallet"**
2. Approve connection di MetaMask popup
3. Select account yang mau digunakan

---

## 👥 User Roles

Aplikasi punya 3 roles berbeda:

### 1. **ADMIN**

- Bisa add kandidat baru
- Bisa register voters
- View semua data

### 2. **VERIFIER**

- Bisa register voters
- View semua data

### 3. **VOTER** (Default)

- Bisa vote (jika sudah registered)
- View kandidat

**Note**: Role ditentukan dari smart contract berdasarkan address wallet.

---

## 🎯 Usage Examples

### Vote untuk Kandidat

1. Connect wallet
2. Pastikan sudah registered (role VOTER)
3. Klik tombol **"Vote"** pada card kandidat
4. Approve transaction di MetaMask
5. Tunggu konfirmasi blockchain

### Register Voter (VERIFIER/ADMIN)

1. Login sebagai VERIFIER atau ADMIN
2. Input address wallet voter di form
3. Klik **"Register Voter"**
4. Approve transaction

### Add Kandidat (ADMIN only)

1. Login sebagai ADMIN
2. Isi form "Nama Kandidat" dan "Visi Misi"
3. Klik **"Tambah Kandidat"**
4. Approve transaction

---

## 🐛 Troubleshooting

### "MetaMask not detected"

**Solution**: Install MetaMask extension dan refresh page

### "Wrong network"

**Solution**: Switch ke network yang sama dengan deployed contract

### "Contract not found"

**Solution**:

1. Verify contract address di `config/contract.ts`
2. Pastikan contract sudah deployed
3. Check network yang aktif di MetaMask

### "Transaction failed"

**Possible reasons**:

- Insufficient gas
- Already voted
- Not registered as voter
- Wrong role (e.g., voter trying to add candidate)

### "Loading stuck"

**Solution**:

1. Refresh page
2. Disconnect & reconnect wallet
3. Check browser console untuk error messages

---

## 📁 Project Structure

```
frontend/
├── app/
│   ├── config/
│   │   └── contract.ts          # ⚙️ Contract config (UPDATE THIS!)
│   ├── hooks/
│   │   ├── useElection.ts       # 🪝 Main blockchain hook
│   │   └── useToast.ts          # 🔔 Toast notifications
│   ├── services/
│   │   └── contract.ts          # 📡 Blockchain operations
│   ├── types/
│   │   ├── ethers.ts            # 📝 Ethers types
│   │   └── user.ts              # 📝 App types
│   ├── utils/
│   │   └── blockchain.ts        # 🛠️ Utility functions
│   └── page.tsx                 # 🎨 Main UI
├── package.json
└── README.md
```

---

## 🔑 Environment Variables (Optional)

Jika mau menggunakan environment variables:

Create `.env.local`:

```bash
NEXT_PUBLIC_CONTRACT_ADDRESS=0xYourContractAddress
NEXT_PUBLIC_NETWORK_ID=31337
```

Update `config/contract.ts`:

```typescript
export const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || "0xDefaultAddress";
```

---

## 🚢 Production Build

### Build for Production:

```bash
npm run build
```

### Run Production Server:

```bash
npm start
```

### Deploy to Vercel:

```bash
npm install -g vercel
vercel --prod
```

---

## 📞 Need Help?

Jika ada masalah:

1. **Check Console**: Browser DevTools → Console tab
2. **Read Error Messages**: Aplikasi sudah punya user-friendly error messages
3. **Check Network**: Pastikan MetaMask connected ke network yang benar
4. **Verify Contract**: Pastikan contract address & ABI sudah benar

---

## ✅ Checklist

Sebelum mulai development:

- [ ] Node.js v18+ installed
- [ ] npm install berhasil
- [ ] MetaMask extension installed
- [ ] Smart contract deployed
- [ ] Contract address updated di `config/contract.ts`
- [ ] MetaMask connected ke network yang benar
- [ ] `npm run dev` berjalan tanpa error

**Happy Coding! 🎉**
