/**
 * Campus Election - Blockchain Voting Application
 * Main page component with UI for voting, admin, and verifier panels
 *
 * @module app/page
 */

"use client";

import React, { useState } from "react";
import { Vote, UserCheck, PlusCircle, ShieldCheck, Wallet, Loader2, CheckCircle2, AlertCircle, Users, School, LogOut, RefreshCcw } from "lucide-react";

// Hooks
import { useElection } from "./hooks/useElection";
import { useToast } from "./hooks/useToast";
import type { ToastType, ToastData } from "./hooks/useToast";

// Types
import type { Candidate, Role, ElectionHook } from "./types/user";

// --- 4. UI COMPONENTS ---

interface NavbarProps {
  address: string | null;
  connect: () => void;
  disconnect: () => void;
  role: Role;
  ethersLoaded: boolean;
}

const Navbar = ({ address, connect, disconnect, role, ethersLoaded }: NavbarProps) => (
  <nav className="bg-blue-900 text-white shadow-lg sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">
        <div className="flex items-center space-x-2">
          <School className="h-8 w-8 text-blue-300" />
          <span className="font-bold text-xl tracking-tight hidden sm:inline">Campus Election</span>
        </div>

        <div className="flex items-center space-x-4">
          {address ? (
            <>
              <div className="hidden md:flex flex-col items-end mr-2">
                <span className="text-xs text-blue-300 font-medium">Connected as</span>
                <span className="text-sm font-bold flex items-center gap-1 uppercase">
                  {role === "ADMIN" && <ShieldCheck size={14} className="text-yellow-400" />}
                  {role === "VERIFIER" && <UserCheck size={14} className="text-green-400" />}
                  {role === "VOTER" && <Users size={14} className="text-white" />}
                  {role}
                </span>
              </div>
              <div className="bg-blue-800 px-4 py-2 rounded-full text-sm font-mono border border-blue-700 flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                {address.slice(0, 6)}...{address.slice(-4)}
              </div>
              <button onClick={disconnect} className="p-2 hover:bg-blue-800 rounded-full transition-colors">
                <LogOut size={20} />
              </button>
            </>
          ) : (
            <button
              onClick={connect}
              disabled={!ethersLoaded}
              className={`bg-white text-blue-900 px-6 py-2 rounded-full font-bold hover:bg-blue-50 transition-all flex items-center gap-2 shadow-md ${!ethersLoaded ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              {ethersLoaded ? <Wallet size={18} /> : <Loader2 size={18} className="animate-spin" />}
              {ethersLoaded ? "Connect Wallet" : "Loading Lib..."}
            </button>
          )}
        </div>
      </div>
    </div>
  </nav>
);

interface CandidateCardProps {
  candidate: Candidate;
  onVote: () => void;
  disabled: boolean;
  loading: boolean;
  hasVoted: boolean;
}

const CandidateCard = ({ candidate, onVote, disabled, loading, hasVoted }: CandidateCardProps) => (
  <div className={`bg-white rounded-2xl shadow-xl overflow-hidden border transition-all duration-300 ${hasVoted ? "opacity-70 grayscale" : "hover:-translate-y-1 hover:shadow-2xl border-slate-100"}`}>
    <div className="h-32 bg-gradient-to-r from-blue-600 to-blue-800 relative">
      <div className="absolute -bottom-12 left-6 p-1 bg-white rounded-full">
        <img src={candidate.ipfsImage} alt={candidate.name} className="w-24 h-24 rounded-full bg-slate-100" />
      </div>
      <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm font-mono">#{candidate.id}</div>
    </div>

    <div className="pt-14 px-6 pb-6">
      <h3 className="text-xl font-bold text-slate-800 mb-1">{candidate.name}</h3>
      <p className="text-slate-500 text-sm mb-4 min-h-[60px] line-clamp-3">{candidate.vision}</p>

      <div className="flex items-center justify-between mt-4 border-t pt-4">
        <div className="text-center">
          <span className="block text-2xl font-bold text-slate-900">{candidate.voteCount}</span>
          <span className="text-xs text-slate-500 uppercase tracking-wider">Suara</span>
        </div>

        <button
          onClick={onVote}
          disabled={disabled || loading || hasVoted}
          className={`px-6 py-2.5 rounded-xl font-semibold flex items-center gap-2 transition-all ${
            hasVoted ? "bg-slate-100 text-slate-400 cursor-not-allowed" : disabled ? "bg-slate-200 text-slate-500 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/30"
          }`}
        >
          {loading ? (
            <Loader2 className="animate-spin" size={20} />
          ) : hasVoted ? (
            <>
              Selesai <CheckCircle2 size={18} />
            </>
          ) : (
            <>
              Vote <Vote size={18} />
            </>
          )}
        </button>
      </div>
    </div>
  </div>
);

interface ToastContainerProps {
  toast: ToastData | null;
}

const ToastContainer = ({ toast }: ToastContainerProps) => {
  if (!toast) return null;
  const bgColors: Record<ToastType, string> = {
    success: "bg-green-50 text-green-800 border-green-200",
    error: "bg-red-50 text-red-800 border-red-200",
    info: "bg-blue-50 text-blue-800 border-blue-200",
  };
  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-in-up">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg ${bgColors[toast.type]}`}>
        <AlertCircle size={20} />
        <span className="font-medium text-sm">{toast.message}</span>
      </div>
    </div>
  );
};

// --- 5. DASHBOARD COMPONENTS ---

interface DashboardProps {
  hook: ElectionHook;
  showToast: (message: string, type: ToastType) => void;
}

const AdminDashboard = ({ hook, showToast }: DashboardProps) => {
  const [name, setName] = useState("");
  const [vision, setVision] = useState("");

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !vision) return;
    try {
      await hook.addCandidate(name, vision);
      showToast("Kandidat berhasil ditambahkan ke Blockchain!", "success");
      setName("");
      setVision("");
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      showToast(msg, "error");
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <ShieldCheck className="text-blue-600" /> Admin Panel
      </h2>
      <form onSubmit={handleAdd} className="space-y-4 max-w-xl">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Nama Kandidat</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Contoh: Budi Santoso" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Visi Misi</label>
          <textarea value={vision} onChange={(e) => setVision(e.target.value)} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-24" placeholder="Jelaskan visi misi singkat..." />
        </div>
        <button type="submit" disabled={hook.loading} className="bg-slate-900 text-white px-6 py-2 rounded-lg hover:bg-slate-800 transition-colors flex items-center gap-2 disabled:opacity-50">
          {hook.loading ? <Loader2 className="animate-spin" /> : <PlusCircle size={18} />}
          Tambah Kandidat
        </button>
      </form>
    </div>
  );
};

const VerifierDashboard = ({ hook, showToast }: DashboardProps) => {
  const [voterAddress, setVoterAddress] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!voterAddress) return;
    try {
      await hook.registerVoter(voterAddress);
      showToast(`Address terdaftar! Tx Hash sent.`, "success");
      setVoterAddress("");
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      showToast(msg, "error");
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mt-8">
      <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <UserCheck className="text-green-600" /> Verifier Panel
      </h2>
      <form onSubmit={handleRegister} className="flex gap-4 items-end">
        <div className="flex-1">
          <label className="block text-sm font-medium text-slate-700 mb-1">Address Mahasiswa</label>
          <input
            type="text"
            value={voterAddress}
            onChange={(e) => setVoterAddress(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none font-mono text-sm"
            placeholder="0x..."
          />
        </div>
        <button type="submit" disabled={hook.loading} className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 flex items-center gap-2 h-[42px]">
          {hook.loading ? <Loader2 className="animate-spin" /> : "Register Voter"}
        </button>
      </form>
    </div>
  );
};

// --- 6. MAIN COMPONENT ---

export default function App() {
  const { toast, showToast } = useToast();
  const election = useElection();
  console.log("Ethers loaded:", election);

  const handleVote = async (id: number) => {
    try {
      await election.vote(id);
      showToast("Vote berhasil! Menunggu konfirmasi block...", "success");
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : String(error);
      showToast(msg, "error");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
      <Navbar address={election.address} connect={election.connectWallet} disconnect={election.disconnectWallet} role={election.userRole} ethersLoaded={election.ethersLoaded} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!election.address && (
          <div className="text-center py-20 animate-fade-in-up">
            <div className="inline-block p-4 rounded-full bg-blue-100 mb-6">
              <School className="w-16 h-16 text-blue-600" />
            </div>
            <h1 className="text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
              Pemira <span className="text-blue-600">Blockchain</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">Selamat datang di sistem pemilihan Ketua BEM. Silakan hubungkan wallet untuk berpartisipasi.</p>
            <div className="flex flex-col items-center gap-2">
              <button
                onClick={election.connectWallet}
                disabled={!election.ethersLoaded}
                className={`bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 flex items-center gap-3 mx-auto ${
                  !election.ethersLoaded ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {election.ethersLoaded ? <Wallet /> : <Loader2 className="animate-spin" />}
                {election.ethersLoaded ? "Hubungkan Wallet" : "Menyiapkan Blockchain..."}
              </button>
              {!election.ethersLoaded && <span className="text-xs text-slate-400">Memuat library ethers.js...</span>}
            </div>
          </div>
        )}

        {election.address && (
          <div className="animate-fade-in">
            {election.userRole === "ADMIN" && <AdminDashboard hook={election} showToast={showToast} />}

            {(election.userRole === "VERIFIER" || election.userRole === "ADMIN") && <VerifierDashboard hook={election} showToast={showToast} />}

            <div className="mt-12">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold text-slate-800">Daftar Kandidat</h2>
                <div className="flex items-center gap-4">
                  {election.loading && <span className="text-sm text-blue-600 animate-pulse">Syncing blockchain...</span>}
                  <button onClick={election.refreshData} className="p-2 bg-white border rounded-full hover:bg-slate-50 text-slate-500">
                    <RefreshCcw size={18} className={election.loading ? "animate-spin" : ""} />
                  </button>
                </div>
              </div>

              {/* Status Voter Panel */}
              {election.userRole === "VOTER" && (
                <div className="mb-8 transition-all">
                  {!election.isRegistered ? (
                    <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                      <AlertCircle className="text-red-600 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-red-800">Anda Belum Terdaftar</h4>
                        <p className="text-sm text-red-600 mt-1">Wallet: {election.address.slice(0, 8)}... tidak terdaftar di smart contract.</p>
                      </div>
                    </div>
                  ) : election.hasVoted ? (
                    <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
                      <CheckCircle2 className="text-green-600 shrink-0" />
                      <div>
                        <h4 className="font-bold text-green-800">Terima Kasih!</h4>
                        <p className="text-sm text-green-600">Hak suara Anda telah tersimpan permanen di blockchain.</p>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-center gap-3">
                      <Vote className="text-blue-600 shrink-0" />
                      <div>
                        <h4 className="font-bold text-blue-800">Silakan Memilih</h4>
                        <p className="text-sm text-blue-600">Pilih kandidat dengan bijak. Transaksi tidak dapat diubah.</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {election.candidates.length === 0 && !election.loading && (
                <div className="text-center py-10 text-slate-500 bg-slate-100 rounded-xl border border-dashed border-slate-300">Belum ada kandidat yang terdaftar di Smart Contract.</div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {election.candidates.map((candidate) => (
                  <CandidateCard
                    key={candidate.id}
                    candidate={candidate}
                    onVote={() => handleVote(candidate.id)}
                    loading={election.loading}
                    hasVoted={election.hasVoted}
                    disabled={
                      (election.userRole !== "VOTER" && election.userRole !== "ADMIN") || // Admin boleh test vote di local, tapi logic SC block
                      !election.isRegistered ||
                      election.hasVoted
                    }
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      <ToastContainer toast={toast} />
    </div>
  );
}
