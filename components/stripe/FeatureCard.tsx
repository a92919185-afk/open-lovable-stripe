"use client";

import { motion } from "framer-motion";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href?: string;
  iconGradient?: string;
  className?: string;
  index?: number;
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  href = "#",
  iconGradient = "from-indigo-500 to-purple-500",
  className,
  index = 0,
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.25, 0.4, 0.25, 1],
      }}
    >
      <motion.a
        href={href}
        className={cn(
          "group relative block h-full rounded-2xl",
          "bg-white/5 backdrop-blur-xl",
          "border border-white/10",
          "p-6 sm:p-8",
          "transition-all duration-300",
          "hover:bg-white/10 hover:border-white/20",
          className
        )}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        {/* Glow effect on hover */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-blue-500/10 blur-xl" />
        </div>

        {/* Icon container */}
        <div className="relative mb-5">
          <div
            className={cn(
              "inline-flex items-center justify-center w-12 h-12 rounded-xl",
              "bg-gradient-to-br",
              iconGradient,
              "shadow-lg shadow-indigo-500/25"
            )}
          >
            <Icon className="w-6 h-6 text-white" strokeWidth={1.5} />
          </div>
        </div>

        {/* Content */}
        <div className="relative">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
            {title}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            {description}
          </p>

          {/* Link with arrow */}
          <div className="flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400">
            <span>Learn more</span>
            <motion.span
              className="inline-block"
              initial={{ x: 0 }}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.span>
          </div>
        </div>
      </motion.a>
    </motion.div>
  );
}

export default FeatureCard;
