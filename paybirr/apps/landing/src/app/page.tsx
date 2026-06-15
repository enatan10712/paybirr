"use client";

import { motion } from "framer-motion";
import { ArrowRight, Shield, Smartphone, Globe, CreditCard, PieChart } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-emerald-500">PayBirr</div>
        <div className="hidden md:flex space-x-8 text-sm font-medium">
          <Link href="#features">Features</Link>
          <Link href="#business">Business</Link>
          <Link href="#developers">Developers</Link>
          <Link href="#security">Security</Link>
        </div>
        <button className="bg-emerald-500 hover:bg-emerald-600 px-6 py-2 rounded-full font-semibold transition">
          Get Started
        </button>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 text-center max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
            The Future of Money <br /> in Ethiopia
          </h1>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            PayBirr is the modern digital wallet and payment gateway designed for the next generation of Ethiopian commerce.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <button className="bg-emerald-500 hover:bg-emerald-600 px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition">
              Download App <ArrowRight size={20} />
            </button>
            <button className="glass px-8 py-4 rounded-xl font-bold transition">
              Merchant Solutions
            </button>
          </div>
        </motion.div>

        {/* Dashboard Mockup */}
        <motion.div
          className="mt-20 glass rounded-2xl p-4 max-w-4xl mx-auto shadow-2xl shadow-emerald-500/20"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <div className="bg-zinc-900 rounded-xl aspect-[16/9] flex items-center justify-center border border-white/5 overflow-hidden">
             <div className="w-full h-full p-8 flex flex-col items-start justify-between">
                <div className="w-full flex justify-between items-center">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <div className="text-xs text-gray-500 font-mono">paybirr.com/dashboard</div>
                </div>
                <div className="flex-grow w-full mt-8 flex gap-6">
                    <div className="w-1/3 glass rounded-lg p-4 flex flex-col gap-4">
                        <div className="h-4 w-1/2 bg-white/10 rounded" />
                        <div className="h-8 w-3/4 bg-white/20 rounded" />
                        <div className="flex-grow bg-white/5 rounded" />
                    </div>
                    <div className="flex-grow glass rounded-lg p-4 flex flex-col gap-4">
                         <div className="h-4 w-1/4 bg-white/10 rounded" />
                         <div className="flex-grow flex items-end gap-2">
                            <div className="flex-grow h-1/2 bg-emerald-500/30 rounded" />
                            <div className="flex-grow h-3/4 bg-emerald-500/50 rounded" />
                            <div className="flex-grow h-full bg-emerald-500 rounded" />
                            <div className="flex-grow h-2/3 bg-emerald-500/40 rounded" />
                         </div>
                    </div>
                </div>
             </div>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center">Core Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <Smartphone className="text-emerald-500" />, title: "Digital Wallet", desc: "Instantly send and receive money with zero fees." },
            { icon: <Globe className="text-emerald-500" />, title: "Payment Gateway", desc: "Accept payments on your website with our easy-to-use APIs." },
            { icon: <Shield className="text-emerald-500" />, title: "Bank Grade Security", desc: "Encryption and fraud detection built into every transaction." },
            { icon: <CreditCard className="text-emerald-500" />, title: "Virtual Cards", desc: "Generate virtual cards for secure online shopping." },
            { icon: <PieChart className="text-emerald-500" />, title: "Analytics", desc: "Smart insights into your spending and business growth." },
            { icon: <ArrowRight className="text-emerald-500" />, title: "Bill Payments", desc: "Pay electricity, water, and internet bills in seconds." },
          ].map((f, i) => (
            <motion.div
              key={i}
              className="glass p-8 rounded-2xl border border-white/5 hover:border-emerald-500/50 transition-colors"
              whileHover={{ y: -5 }}
            >
              <div className="mb-4">{f.icon}</div>
              <h3 className="text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-gray-400">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/10 px-6 text-center">
        <div className="text-2xl font-bold text-emerald-500 mb-6">PayBirr</div>
        <p className="text-gray-500 mb-8 max-w-lg mx-auto">
          Empowering Ethiopia's economy through innovative financial technology.
        </p>
        <div className="flex justify-center gap-8 mb-12 text-gray-400">
            <Link href="#">Terms</Link>
            <Link href="#">Privacy</Link>
            <Link href="#">Support</Link>
        </div>
        <div className="text-sm text-gray-600">
          © 2026 PayBirr Technologies. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
