"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Twitter, Github, Linkedin, Globe, ArrowRight } from "lucide-react";

const footerLinks = {
  products: {
    title: "Products",
    links: [
      { label: "Payments", href: "#payments" },
      { label: "Billing", href: "#billing" },
      { label: "Connect", href: "#connect" },
      { label: "Identity", href: "#identity" },
      { label: "Atlas", href: "#atlas" },
      { label: "Climate", href: "#climate" },
    ],
  },
  solutions: {
    title: "Solutions",
    links: [
      { label: "E-commerce", href: "#ecommerce" },
      { label: "SaaS", href: "#saas" },
      { label: "Marketplaces", href: "#marketplaces" },
      { label: "Platforms", href: "#platforms" },
      { label: "Creators", href: "#creators" },
    ],
  },
  developers: {
    title: "Developers",
    links: [
      { label: "Documentation", href: "#docs" },
      { label: "API Reference", href: "#api" },
      { label: "API Status", href: "#status" },
      { label: "Open Source", href: "#opensource" },
    ],
  },
  resources: {
    title: "Resources",
    links: [
      { label: "Support", href: "#support" },
      { label: "Contact", href: "#contact" },
      { label: "Privacy", href: "#privacy" },
      { label: "Terms", href: "#terms" },
    ],
  },
  company: {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Blog", href: "#blog" },
      { label: "Careers", href: "#careers" },
      { label: "Press", href: "#press" },
    ],
  },
};

const socialLinks = [
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
];

const languages = [
  { code: "en", label: "English (US)" },
  { code: "pt", label: "Português" },
  { code: "es", label: "Español" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [selectedLang, setSelectedLang] = useState("en");

  const linkHoverVariants = {
    initial: { opacity: 0.6 },
    hover: { opacity: 1 },
  };

  const iconHoverVariants = {
    initial: { scale: 1, y: 0 },
    hover: { scale: 1.1, y: -2 },
  };

  return (
    <footer className="relative bg-slate-950">
      {/* Top gradient border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-700/50 to-transparent" />
      
      {/* Main footer content */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Top section - Logo/Tagline and Newsletter */}
        <div className="py-16 border-b border-slate-800/50">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            {/* Logo and tagline */}
            <div className="flex flex-col gap-4">
              <motion.a
                href="#"
                className="flex items-center gap-3 group"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="relative w-10 h-10">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#635BFF] to-[#8B5CF6] rounded-xl" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg
                      viewBox="0 0 24 24"
                      className="w-6 h-6 text-white"
                      fill="currentColor"
                    >
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                    </svg>
                  </div>
                </div>
                <span className="text-2xl font-semibold tracking-tight text-white">
                  Nexus
                </span>
              </motion.a>
              <p className="text-slate-400 text-sm max-w-xs">
                Financial infrastructure for the internet. Powering payments for ambitious companies worldwide.
              </p>
            </div>

            {/* Newsletter signup */}
            <div className="flex flex-col gap-3 lg:max-w-sm w-full lg:w-auto">
              <p className="text-white font-medium text-sm">Subscribe to our newsletter</p>
              <div className="flex gap-2">
                <motion.div
                  className="relative flex-1"
                  animate={{
                    boxShadow: isInputFocused
                      ? "0 0 0 2px rgba(99, 91, 255, 0.3)"
                      : "0 0 0 0px rgba(99, 91, 255, 0)",
                  }}
                  transition={{ duration: 0.2 }}
                  style={{ borderRadius: "10px" }}
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setIsInputFocused(true)}
                    onBlur={() => setIsInputFocused(false)}
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder:text-slate-500 focus:outline-none focus:border-[#635BFF] transition-colors text-sm"
                  />
                </motion.div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-5 py-3 rounded-xl bg-[#635BFF] text-white font-medium text-sm hover:bg-[#635BFF]/90 transition-colors flex items-center gap-2 whitespace-nowrap"
                >
                  Subscribe
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Links section - 5 columns */}
        <div className="py-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12">
          {Object.entries(footerLinks).map(([key, section]) => (
            <div key={key} className="flex flex-col gap-4">
              <h3 className="text-white font-semibold text-sm tracking-wide">
                {section.title}
              </h3>
              <ul className="flex flex-col gap-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      className="text-slate-400 text-sm hover:text-white transition-colors inline-block"
                      initial="initial"
                      whileHover="hover"
                      variants={linkHoverVariants}
                      transition={{ duration: 0.2 }}
                    >
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom section */}
        <div className="py-8 border-t border-slate-800/50">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            {/* Copyright */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <p className="text-slate-500 text-sm">
                © {new Date().getFullYear()} Nexus, Inc. All rights reserved.
              </p>
              
              {/* Language selector */}
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-slate-500" />
                <select
                  value={selectedLang}
                  onChange={(e) => setSelectedLang(e.target.value)}
                  className="bg-transparent text-slate-400 text-sm focus:outline-none cursor-pointer hover:text-white transition-colors"
                >
                  {languages.map((lang) => (
                    <option key={lang.code} value={lang.code} className="bg-slate-900">
                      {lang.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
                  initial="initial"
                  whileHover="hover"
                  variants={iconHoverVariants}
                  transition={{ duration: 0.2 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
