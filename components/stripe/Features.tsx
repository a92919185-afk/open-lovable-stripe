"use client";

import { motion } from "framer-motion";
import { CreditCard, Repeat, Users, Shield, Globe, Leaf } from "lucide-react";
import { FeatureCard } from "./FeatureCard";

const features = [
  {
    icon: CreditCard,
    title: "Payments",
    description: "Accept payments online and in-person. Support for cards, wallets, bank transfers, and local payment methods worldwide.",
    iconGradient: "from-violet-500 to-purple-600",
  },
  {
    icon: Repeat,
    title: "Billing",
    description: "Recurring billing and invoicing. Automate subscriptions, send invoices, and manage customer lifecycle.",
    iconGradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Users,
    title: "Connect",
    description: "Marketplace and platform payments. Split payments, manage payouts, and onboard sellers seamlessly.",
    iconGradient: "from-emerald-500 to-teal-500",
  },
  {
    icon: Shield,
    title: "Identity",
    description: "Identity verification. Verify users with document checks, biometric verification, and global compliance.",
    iconGradient: "from-orange-500 to-amber-500",
  },
  {
    icon: Globe,
    title: "Atlas",
    description: "Incorporate your company. Form a legal entity, issue stock, and manage compliance from day one.",
    iconGradient: "from-rose-500 to-pink-500",
  },
  {
    icon: Leaf,
    title: "Climate",
    description: "Carbon removal. Fund carbon removal technologies and offset your business footprint automatically.",
    iconGradient: "from-green-500 to-emerald-600",
  },
];

export function Features() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />
      
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Glow effects */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8"
          >
            <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
            <span className="text-sm font-medium text-slate-300">
              Complete financial platform
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6"
          >
            Everything you need to{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              run your business
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-slate-400 leading-relaxed"
          >
            A unified platform that powers your entire revenue lifecycle. 
            From first payment to global scale.
          </motion.p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              iconGradient={feature.iconGradient}
              index={index}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 sm:mt-20 text-center"
        >
          <p className="text-slate-400 mb-6">
            Ready to get started?
          </p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-slate-900 font-semibold shadow-lg shadow-white/20 hover:shadow-xl hover:shadow-white/30 transition-all"
          >
            Create account
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

export default Features;
