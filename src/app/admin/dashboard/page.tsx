"use client";

import { motion } from "framer-motion";
import {
  Terminal,
  Activity,
  ShieldCheck,
  Cpu,
  Globe2,
  Lock,
  Database,
  Search
} from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-[#000] p-6 font-mono text-neon-green selection:bg-neon-green selection:text-black">
      {/* Header */}
      <header className="mb-8 flex items-center justify-between border-b border-neon-green/20 pb-4">
        <div className="flex items-center space-x-4">
          <Terminal className="h-6 w-6" />
          <h1 className="text-xl font-bold tracking-[0.2em]">PAYBIRR_OS: ADMIN_V1.0.4</h1>
        </div>
        <div className="flex items-center space-x-6 text-[10px] uppercase">
          <div className="flex items-center space-x-2">
            <div className="h-2 w-2 rounded-full bg-neon-green animate-pulse" />
            <span>Server: North-Africa-01</span>
          </div>
          <div>Uptime: 452:12:04</div>
        </div>
      </header>

      {/* Grid Layout */}
      <div className="grid gap-6 lg:grid-cols-4">

        {/* Real-time Data Stream */}
        <div className="lg:col-span-3 glass-card bg-black/80 border-neon-green/20 p-6">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Activity className="h-4 w-4" />
              <span className="text-xs uppercase font-bold">Live Transaction Network</span>
            </div>
            <div className="text-[10px] opacity-50">SCANNING FOR ANOMALIES...</div>
          </div>

          <div className="h-[400px] w-full overflow-hidden rounded bg-[#050505] p-4 text-[10px] leading-relaxed">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="mb-1 grid grid-cols-4 gap-4 border-b border-white/5 pb-1 font-mono"
              >
                <span className="text-white/40">[{new Date().toLocaleTimeString()}]</span>
                <span className="text-neon-green">TXID_{Math.random().toString(36).substring(7).toUpperCase()}</span>
                <span className="text-silver">USD_{(Math.random() * 1000).toFixed(2)}</span>
                <span className="text-right text-neon-green/50">FLOW_SECURE</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* System Health */}
        <div className="space-y-6">
          <div className="glass-card border-neon-green/20 bg-black/80 p-6">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest">System Health</h3>
            <div className="space-y-4">
              {[
                { label: "CPU Load", val: "24%", icon: Cpu },
                { label: "Node Latency", val: "12ms", icon: Globe2 },
                { label: "DB Integrity", val: "Optimal", icon: Database },
              ].map((stat, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 opacity-60">
                    <stat.icon className="h-3 w-3" />
                    <span className="text-[10px]">{stat.label}</span>
                  </div>
                  <span className="text-xs font-bold">{stat.val}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card border-red-500/20 bg-black/80 p-6">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-red-500">Security Alerts</h3>
            <div className="space-y-3">
              {[1, 2].map((_, i) => (
                <div key={i} className="flex items-start space-x-3 text-[10px] text-red-400">
                  <ShieldCheck className="h-4 w-4 mt-1 shrink-0" />
                  <span>Brute-force attempt blocked from 192.168.1.10{i}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card border-neon-green/20 bg-black/80 p-6">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest">Quick Commands</h3>
            <div className="grid grid-cols-2 gap-2">
              {["REBOOT", "PURGE", "EXPORT", "SCAN"].map((cmd) => (
                <button key={cmd} className="border border-neon-green/30 py-2 text-[10px] hover:bg-neon-green/10 transition-colors">
                  {cmd}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Status Bar */}
      <footer className="fixed bottom-0 left-0 flex w-full items-center justify-between bg-neon-green px-6 py-1 text-[10px] font-bold text-black uppercase">
        <div className="flex space-x-6">
          <span>Encrypted Tunnel: ACTIVE</span>
          <span>Protocol: PB-P2P-v2</span>
        </div>
        <div>AUTHORIZED PERSONNEL ONLY</div>
      </footer>
    </div>
  );
}
