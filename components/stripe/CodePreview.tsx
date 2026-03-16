"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const codeLines = [
  { text: "import { Nexus } from '@nexus/payments';", color: "text-purple-400" },
  { text: "", color: "" },
  { text: "const nexus = new Nexus({", color: "text-blue-400" },
  { text: "  apiKey: process.env.NEXUS_API_KEY,", color: "text-slate-300" },
  { text: "  environment: 'production'", color: "text-slate-300" },
  { text: "});", color: "text-blue-400" },
  { text: "", color: "" },
  { text: "// Create a payment intent", color: "text-slate-500" },
  { text: "const payment = await nexus.payments.create({", color: "text-yellow-300" },
  { text: "  amount: 2000,", color: "text-slate-300" },
  { text: "  currency: 'usd',", color: "text-green-400" },
  { text: "  customer: 'cust_123456',", color: "text-slate-300" },
  { text: "  metadata: {", color: "text-slate-300" },
  { text: "    orderId: 'order_789'", color: "text-orange-400" },
  { text: "  }", color: "text-slate-300" },
  { text: "});", color: "text-yellow-300" },
  { text: "", color: "" },
  { text: "console.log(`Payment created: ${payment.id}`);", color: "text-blue-300" },
];

export function CodePreview() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    const typeInterval = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= codeLines.length) {
          clearInterval(typeInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 80);

    return () => clearInterval(typeInterval);
  }, []);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setCursorVisible((prev) => !prev);
    }, 530);

    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 10 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.8, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
      className="relative w-full max-w-lg"
    >
      {/* Glow effect */}
      <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-blue-500/20 rounded-3xl blur-2xl" />
      
      {/* Main card */}
      <div className="relative bg-slate-900/95 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl overflow-hidden">
        {/* Window header */}
        <div className="flex items-center gap-2 px-4 py-3 bg-slate-800/50 border-b border-slate-700/50">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <div className="flex-1 text-center">
            <span className="text-xs text-slate-500 font-mono">nexus-payments.ts</span>
          </div>
          <div className="w-14" />
        </div>

        {/* Code content */}
        <div className="p-6 font-mono text-sm leading-relaxed">
          <div className="flex">
            {/* Line numbers */}
            <div className="select-none pr-4 text-right text-slate-600 text-xs">
              {codeLines.map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: i < visibleLines ? 1 : 0.3 }}
                  transition={{ duration: 0.2 }}
                >
                  {i + 1}
                </motion.div>
              ))}
            </div>

            {/* Code */}
            <div className="flex-1">
              {codeLines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ 
                    opacity: i < visibleLines ? 1 : 0,
                    x: i < visibleLines ? 0 : -10 
                  }}
                  transition={{ duration: 0.3, delay: i * 0.02 }}
                  className={`${line.color} whitespace-pre`}
                >
                  {line.text}
                  {i === visibleLines - 1 && i < codeLines.length && (
                    <motion.span
                      animate={{ opacity: cursorVisible ? 1 : 0 }}
                      className="inline-block w-2 h-4 bg-indigo-400 ml-0.5 align-middle"
                    />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Status bar */}
        <div className="flex items-center justify-between px-4 py-2 bg-slate-800/50 border-t border-slate-700/50 text-xs text-slate-500">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Connected
            </span>
            <span>TypeScript</span>
          </div>
          <div className="flex items-center gap-4">
            <span>UTF-8</span>
            <span>Ln {Math.min(visibleLines, codeLines.length)}, Col 1</span>
          </div>
        </div>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-purple-500/5 pointer-events-none" />
      </div>

      {/* Floating badges */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute -right-4 top-8 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 p-3"
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <span className="text-white text-xs font-bold">$</span>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-900 dark:text-white">Payment received</p>
            <p className="text-[10px] text-slate-500">$2,000.00 USD</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.8, duration: 0.5 }}
        className="absolute -left-6 bottom-20 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 p-3"
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs text-slate-600 dark:text-slate-300">API latency: 24ms</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default CodePreview;
