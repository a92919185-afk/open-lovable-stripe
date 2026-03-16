"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check } from "lucide-react";
import copyToClipboard from "copy-to-clipboard";

type Language = "curl" | "node" | "python" | "go";

interface CodeExample {
  language: Language;
  label: string;
  code: string;
}

const codeExamples: CodeExample[] = [
  {
    language: "curl",
    label: "cURL",
    code: `curl https://api.stripe.com/v1/payment_intents \\
  -u YOUR_STRIPE_SECRET_KEY: \\
  -d amount=2000 \\
  -d currency=usd \\
  -d "automatic_payment_methods[enabled]"=true`,
  },
  {
    language: "node",
    label: "Node.js",
    code: `import Stripe from 'stripe';
const stripe = new Stripe('YOUR_STRIPE_SECRET_KEY');

const paymentIntent = await stripe.paymentIntents.create({
  amount: 2000,
  currency: 'usd',
  automatic_payment_methods: {
    enabled: true,
  },
});

console.log(paymentIntent.client_secret);`,
  },
  {
    language: "python",
    label: "Python",
    code: `import stripe
stripe.api_key = "YOUR_STRIPE_SECRET_KEY"

payment_intent = stripe.PaymentIntent.create(
    amount=2000,
    currency="usd",
    automatic_payment_methods={"enabled": True},
)

print(payment_intent.client_secret)`,
  },
  {
    language: "go",
    label: "Go",
    code: `import (
    "github.com/stripe/stripe-go/v76"
    "github.com/stripe/stripe-go/v76/paymentintent"
)

stripe.Key = "YOUR_STRIPE_SECRET_KEY"

params := &stripe.PaymentIntentParams{
    Amount:   stripe.Int64(2000),
    Currency: stripe.String(string(stripe.CurrencyUSD)),
    AutomaticPaymentMethods: &stripe.PaymentIntentAutomaticPaymentMethodsParams{
        Enabled: stripe.Bool(true),
    },
}

pi, _ := paymentintent.New(params)`,
  },
];

const getLanguageColor = (lang: Language): string => {
  switch (lang) {
    case "curl":
      return "text-slate-300";
    case "node":
      return "text-yellow-300";
    case "python":
      return "text-green-400";
    case "go":
      return "text-cyan-400";
    default:
      return "text-slate-300";
  }
};

export function Terminal() {
  const [activeTab, setActiveTab] = useState<Language>("node");
  const [copied, setCopied] = useState(false);
  const [typedCode, setTypedCode] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const activeExample = codeExamples.find((ex) => ex.language === activeTab)!;

  useEffect(() => {
    setIsTyping(true);
    setTypedCode("");
    const code = activeExample.code;
    let index = 0;

    const typeInterval = setInterval(() => {
      if (index < code.length) {
        setTypedCode(code.slice(0, index + 1));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(typeInterval);
      }
    }, 12);

    return () => clearInterval(typeInterval);
  }, [activeExample.code]);

  const handleCopy = () => {
    copyToClipboard(activeExample.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      className="relative w-full max-w-2xl"
    >
      <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-blue-500/20 rounded-3xl blur-2xl" />

      <div className="relative bg-[#1e1e1e] rounded-xl border border-slate-700/50 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 bg-[#252526] border-b border-slate-700/50">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
            <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
            <div className="w-3 h-3 rounded-full bg-[#27ca40]" />
          </div>

          <div className="flex items-center gap-1">
            {codeExamples.map((example) => (
              <button
                key={example.language}
                onClick={() => setActiveTab(example.language)}
                className={`relative px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200 ${
                  activeTab === example.language
                    ? "text-white"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {activeTab === example.language && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-slate-700/60 rounded-md"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{example.label}</span>
              </button>
            ))}
          </div>

          <motion.button
            onClick={handleCopy}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1.5 px-2 py-1 text-xs text-slate-400 hover:text-slate-200 transition-colors rounded hover:bg-slate-700/50"
          >
            <AnimatePresence mode="wait">
              {copied ? (
                <motion.div
                  key="check"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex items-center gap-1.5 text-green-400"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Copied!</span>
                </motion.div>
              ) : (
                <motion.div
                  key="copy"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex items-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        <div className="relative p-6 font-mono text-sm leading-relaxed min-h-[320px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <pre className="text-slate-300 whitespace-pre-wrap break-all">
                <code>
                  {typedCode}
                  {isTyping && (
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ repeat: Infinity, duration: 0.8 }}
                      className="inline-block w-2 h-4 bg-indigo-400 ml-0.5 align-middle"
                    />
                  )}
                </code>
              </pre>
            </motion.div>
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-purple-500/5 pointer-events-none" />
        </div>

        <div className="flex items-center justify-between px-4 py-2 bg-[#252526] border-t border-slate-700/50 text-xs text-slate-500">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Ready
            </span>
            <span className="capitalize">{activeExample.label}</span>
          </div>
          <div className="flex items-center gap-4">
            <span>UTF-8</span>
            <span>Ln 1, Col {typedCode.split("\n").pop()?.length || 1}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default Terminal;
