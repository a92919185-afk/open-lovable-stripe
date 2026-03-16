"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Shield, Zap, Globe } from "lucide-react";
import AnimatedGradient from "./AnimatedGradient";
import CodePreview from "./CodePreview";

const trustBadges = [
  { name: "Vercel", icon: "▲" },
  { name: "Stripe", icon: "◆" },
  { name: "Notion", icon: "⬡" },
  { name: "Linear", icon: "◐" },
  { name: "Figma", icon: "◎" },
];

const features = [
  { icon: Zap, text: "Instant setup" },
  { icon: Shield, text: "Enterprise security" },
  { icon: Globe, text: "Global coverage" },
];

export function Hero() {
  const [email, setEmail] = useState("");
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="relative min-h-screen overflow-hidden">
      <AnimatedGradient />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left content */}
          <div className="max-w-2xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-700/50 backdrop-blur-sm mb-8"
            >
              <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
              <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                Now with instant payouts
              </span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
            >
              <span className="text-slate-900 dark:text-white">Financial</span>
              <br />
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                infrastructure
              </span>
              <br />
              <span className="text-slate-900 dark:text-white">for the internet</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed max-w-xl"
            >
              Nexus powers online payments, billing, and financial operations 
              for ambitious companies worldwide. Start accepting payments in minutes.
            </motion.p>

            {/* Email signup */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3 mb-8"
            >
              <div className="relative flex-1 max-w-md">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-5 py-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
                />
              </div>
              <motion.button
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold shadow-lg shadow-slate-900/20 dark:shadow-white/20 hover:shadow-xl hover:shadow-slate-900/30 dark:hover:shadow-white/30 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
              >
                Start now
                <motion.span
                  animate={{ x: isHovered ? 4 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.span>
              </motion.button>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-6 mb-12"
            >
              {features.map((feature, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <feature.icon className="w-4 h-4 text-indigo-500" />
                  <span>{feature.text}</span>
                </div>
              ))}
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <p className="text-sm text-slate-500 dark:text-slate-500 mb-4">
                Trusted by industry leaders
              </p>
              <div className="flex flex-wrap items-center gap-8">
                {trustBadges.map((badge, i) => (
                  <motion.div
                    key={badge.name}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    className="flex items-center gap-2 text-slate-400 dark:text-slate-600 hover:text-slate-600 dark:hover:text-slate-400 transition-colors"
                  >
                    <span className="text-xl">{badge.icon}</span>
                    <span className="font-semibold text-sm">{badge.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right content - Code Preview */}
          <div className="relative lg:pl-8">
            <CodePreview />

            {/* Decorative elements */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2, duration: 0.8 }}
              className="absolute -z-10 top-1/2 right-0 w-[600px] h-[600px] -translate-y-1/2"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-blue-500/10 rounded-full blur-3xl" />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-slate-950 to-transparent pointer-events-none" />
    </section>
  );
}

export default Hero;
