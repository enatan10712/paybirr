"use client";

import { motion } from "framer-motion";
import { ArrowLeft, UserCheck, ShieldAlert, Zap, Search, Fingerprint } from "lucide-react";
import Link from "next/link";

export default function AgentDashboard() {
  return (
    <div className="min-h-screen bg-black px-4 py-8">
      <header className="mb-8 flex items-center justify-between">
        <Link href="/" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/5 bg-background-secondary text-silver">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="text-right">
          <div className="text-xs text-silver-dim">Agent ID: #AG-7712</div>
          <div className="text-sm font-bold text-neon-green">Status: Online</div>
        </div>
      </header>

      <main className="max-w-md mx-auto">
        <h1 className="mb-8 text-3xl font-bold metallic-text">Field Operations</h1>

        {/* Identity Verification */}
        <section className="glass-card mb-8 p-8 flex flex-col items-center text-center">
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-neon-green/10 border-2 border-dashed border-neon-green/30">
            <Fingerprint className="h-12 w-12 text-neon-green" />
          </div>
          <h2 className="mb-2 text-xl font-bold text-white">Scan ID / Fingerprint</h2>
          <p className="mb-8 text-sm text-silver-dim">Verify customer identity for high-value cash deposits.</p>
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-silver-dim" />
            <input
              type="text"
              placeholder="Enter Customer ID..."
              className="w-full rounded-xl bg-black border border-white/10 px-12 py-4 text-white placeholder:text-silver-dim focus:border-neon-green/50 outline-none transition-all"
            />
          </div>
        </section>

        {/* Action Grid */}
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: "Cash Deposit", icon: Zap, color: "text-neon-green" },
            { label: "Withdrawal", icon: UserCheck, color: "text-blue-400" },
            { label: "Verify Identity", icon: ShieldAlert, color: "text-purple-400" },
            { label: "New Account", icon: Search, color: "text-orange-400" },
          ].map((action, i) => (
            <motion.button
              key={i}
              whileTap={{ scale: 0.95 }}
              className="glass-card p-6 flex flex-col items-start justify-between min-h-[140px]"
            >
              <action.icon className={`h-8 w-8 mb-4 ${action.color}`} />
              <div className="text-sm font-bold text-silver">{action.label}</div>
            </motion.button>
          ))}
        </div>

        {/* Recent Verifications */}
        <section className="mt-12">
          <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-silver-dim">Recent Verifications</h3>
          <div className="space-y-3">
            {[1, 2].map((_, i) => (
              <div key={i} className="flex items-center justify-between rounded-xl bg-background-secondary p-4 border border-white/5">
                <div className="flex items-center space-x-3">
                  <div className="h-2 w-2 rounded-full bg-neon-green" />
                  <span className="text-sm text-silver">Customer Verification: #8821{i}</span>
                </div>
                <span className="text-[10px] text-silver-dim">2m ago</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
