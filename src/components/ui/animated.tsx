"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface NeonButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
  variant?: "primary" | "outline";
}

export function NeonButton({ children, variant = "primary", className, ...props }: NeonButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0, 255, 0, 0.4)" }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "relative overflow-hidden rounded-full font-bold transition-all duration-300",
        variant === "primary" ? "bg-neon-green text-black" : "border border-neon-green/50 text-neon-green bg-transparent",
        "px-8 py-3",
        className
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <motion.div
        className="absolute inset-0 z-0 bg-white/20 opacity-0"
        whileTap={{ opacity: 1, scale: 2 }}
        transition={{ duration: 0.4 }}
      />
    </motion.button>
  );
}

export function FloatingCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)" }}
      className={cn("glass-card", className)}
    >
      {children}
    </motion.div>
  );
}
