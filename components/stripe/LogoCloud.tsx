"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface LogoCloudProps {
  className?: string;
}

const companies = [
  { name: "Shopify", width: "w-24" },
  { name: "Salesforce", width: "w-28" },
  { name: "Amazon", width: "w-20" },
  { name: "Google", width: "w-20" },
  { name: "Microsoft", width: "w-28" },
  { name: "Uber", width: "w-16" },
  { name: "Slack", width: "w-20" },
  { name: "Notion", width: "w-20" },
  { name: "Figma", width: "w-16" },
  { name: "Vercel", width: "w-20" },
];

export function LogoCloud({ className }: LogoCloudProps) {
  // Duplicate logos for seamless loop
  const duplicatedLogos = [...companies, ...companies];

  return (
    <div
      className={cn(
        "relative overflow-hidden py-8",
        "border-y border-slate-200",
        "bg-slate-50/50",
        className
      )}
    >
      {/* Gradient masks */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-50/50 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-50/50 to-transparent z-10 pointer-events-none" />

      {/* Marquee container */}
      <motion.div
        className="flex items-center gap-16"
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 30,
            ease: "linear",
          },
        }}
      >
        {duplicatedLogos.map((company, index) => (
          <div
            key={`${company.name}-${index}`}
            className={cn(
              "flex-shrink-0",
              company.width,
              "h-10",
              "flex items-center justify-center",
              "transition-all duration-300",
              "grayscale opacity-50 hover:grayscale-0 hover:opacity-100",
              "cursor-pointer"
            )}
          >
            <span
              className={cn(
                "text-slate-400 font-bold text-lg tracking-tight",
                "transition-colors duration-300",
                "hover:text-slate-800"
              )}
            >
              {company.name}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default LogoCloud;
