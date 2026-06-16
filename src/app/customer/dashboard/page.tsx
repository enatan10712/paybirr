"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Wallet, Send, Download, QrCode, ArrowUpRight, History } from "lucide-react";

const Scene = dynamic(() => import("@/components/3d/scene"), { ssr: false });
const WalletCard3D = dynamic(() => import("@/components/3d/wallet-card"), { ssr: false });

export default function CustomerDashboard() {
  const transactions = [
    { name: "Tesla Supercharge", amount: "-$42.50", date: "Today", type: "out" },
    { name: "Cyber Coffee", amount: "-$8.00", date: "Today", type: "out" },
    { name: "Salary Deposit", amount: "+$4,200.00", date: "Yesterday", type: "in" },
    { name: "Vault Transfer", amount: "-$500.00", date: "2 days ago", type: "out" },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-black">
      {/* Mobile-first Navigation */}
      <nav className="fixed bottom-0 z-50 flex w-full items-center justify-around bg-black/80 p-4 backdrop-blur-xl border-t border-white/5 md:top-0 md:bottom-auto">
        {[Wallet, History, QrCode, Send].map((Icon, i) => (
          <button key={i} className="flex flex-col items-center space-y-1 text-silver hover:text-neon-green transition-colors">
            <Icon className="h-6 w-6" />
          </button>
        ))}
      </nav>

      <main className="flex-1 px-4 pb-24 pt-8 md:pt-24 md:max-w-4xl md:mx-auto w-full">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-silver-dim text-sm uppercase tracking-widest">Total Balance</h2>
            <div className="flex items-baseline space-x-2">
              <span className="text-4xl font-bold metallic-text">$12,840</span>
              <span className="digital-number">.64</span>
            </div>
          </div>
          <div className="h-12 w-12 rounded-full border border-neon-green/30 bg-neon-green/10 flex items-center justify-center">
            <div className="h-2 w-2 rounded-full bg-neon-green animate-pulse" />
          </div>
        </header>

        {/* 3D Card Display */}
        <div className="mb-12 h-64 w-full">
          <Scene className="h-full w-full">
            <WalletCard3D />
          </Scene>
        </div>

        {/* Quick Actions */}
        <div className="mb-12 grid grid-cols-4 gap-4">
          {[
            { label: "Send", icon: Send },
            { label: "Receive", icon: Download },
            { label: "Scan", icon: QrCode },
            { label: "Cards", icon: Wallet }
          ].map((action, i) => (
            <button key={i} className="flex flex-col items-center space-y-2">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-background-tertiary border border-white/5 transition-all hover:border-neon-green/40 hover:shadow-neon-glow">
                <action.icon className="h-6 w-6 text-neon-green" />
              </div>
              <span className="text-xs text-silver-dim">{action.label}</span>
            </button>
          ))}
        </div>

        {/* Recent Transactions */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-bold text-silver-metallic">Activity</h3>
            <button className="text-xs text-neon-green">View All</button>
          </div>
          <div className="space-y-4">
            {transactions.map((tx, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card flex items-center justify-between p-4"
              >
                <div className="flex items-center space-x-4">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-black ${tx.type === 'in' ? 'text-neon-green' : 'text-silver'}`}>
                    <ArrowUpRight className={tx.type === 'out' ? 'rotate-0' : 'rotate-180'} />
                  </div>
                  <div>
                    <div className="font-medium text-silver">{tx.name}</div>
                    <div className="text-xs text-silver-dim">{tx.date}</div>
                  </div>
                </div>
                <div className={`font-mono font-bold ${tx.type === 'in' ? 'text-neon-green' : 'text-white'}`}>
                  {tx.amount}
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
