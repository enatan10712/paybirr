"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, Globe } from "lucide-react";
import Link from "next/link";

const Scene = dynamic(() => import("@/components/3d/scene"), { ssr: false });
const PayBirrLogo3D = dynamic(() => import("@/components/3d/paybirr-logo"), { ssr: false });

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 flex w-full items-center justify-between px-8 py-6 backdrop-blur-md">
        <div className="text-2xl font-bold tracking-tighter text-neon-green">PAYBIRR</div>
        <div className="hidden space-x-8 md:flex">
          <Link href="/customer" className="text-sm text-silver hover:text-neon-green transition-colors">Customer</Link>
          <Link href="/merchant" className="text-sm text-silver hover:text-neon-green transition-colors">Merchant</Link>
          <Link href="/agent" className="text-sm text-silver hover:text-neon-green transition-colors">Agent</Link>
        </div>
        <button className="rounded-full border border-neon-green/50 px-6 py-2 text-sm text-neon-green hover:bg-neon-green/10 transition-all">
          Connect Wallet
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative flex min-h-screen flex-col items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <Scene className="h-full w-full opacity-60">
            <PayBirrLogo3D />
          </Scene>
        </div>

        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-clamp-h1 metallic-text leading-none tracking-tighter mb-6">
              THE FUTURE OF <br />
              <span className="text-neon-green">MONEY IS LIGHT</span>
            </h1>
            <p className="mx-auto max-w-2xl text-clamp-body text-silver/70 mb-10">
              Experience the ultra-premium fintech ecosystem built for the next generation.
              Secure, lightning-fast, and visually stunning.
            </p>

            <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-6 sm:space-y-0">
              <Link href="/customer/dashboard" className="neon-button flex items-center group">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/merchant/dashboard" className="rounded-full border border-silver/20 bg-white/5 px-8 py-3 font-bold backdrop-blur-sm transition-all hover:bg-white/10">
                Merchant Solutions
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating Gradient Orb */}
        <div className="absolute bottom-[-20%] left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-neon-green/10 blur-[150px]" />
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-24">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { icon: Shield, title: "Cyber Security", desc: "Military-grade encryption for every transaction." },
            { icon: Zap, title: "Instant Flows", desc: "Money moves at the speed of light across our network." },
            { icon: Globe, title: "Global Reach", desc: "Borderless payments for a decentralized world." }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="glass-card p-8"
            >
              <feature.icon className="mb-6 h-12 w-12 text-neon-green" />
              <h3 className="mb-4 text-xl font-bold text-silver-metallic">{feature.title}</h3>
              <p className="text-silver-dim">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
