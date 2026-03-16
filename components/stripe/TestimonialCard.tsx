"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { cn } from "@/lib/utils";

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  company: string;
  className?: string;
  index?: number;
}

export function TestimonialCard({
  quote,
  author,
  role,
  company,
  className,
  index = 0,
}: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.25, 0.4, 0.25, 1],
      }}
      className={cn(
        "group relative flex flex-col h-full",
        "bg-white",
        "rounded-2xl",
        "border border-slate-200",
        "p-8",
        "transition-all duration-500",
        "hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/50",
        className
      )}
    >
      {/* Large decorative quotation mark */}
      <div className="absolute -top-3 -left-2 opacity-10 pointer-events-none">
        <Quote className="w-20 h-20 text-slate-400 fill-slate-400" />
      </div>

      {/* Company logo placeholder */}
      <div className="mb-6 relative z-10">
        <div
          className={cn(
            "inline-flex items-center justify-center",
            "px-4 py-2 rounded-lg",
            "bg-slate-100",
            "text-slate-600 font-semibold text-sm",
            "transition-colors duration-300",
            "group-hover:bg-slate-900 group-hover:text-white"
          )}
        >
          {company}
        </div>
      </div>

      {/* Quote text */}
      <blockquote className="flex-1 mb-8 relative z-10">
        <p className="text-lg text-slate-700 leading-relaxed font-medium">
          &ldquo;{quote}&rdquo;
        </p>
      </blockquote>

      {/* Author info */}
      <div className="flex items-center gap-4 pt-6 border-t border-slate-100">
        {/* Avatar placeholder */}
        <div
          className={cn(
            "w-12 h-12 rounded-full",
            "bg-gradient-to-br from-slate-200 to-slate-300",
            "flex items-center justify-center",
            "text-slate-600 font-semibold text-sm",
            "transition-transform duration-300",
            "group-hover:scale-110"
          )}
        >
          {author
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </div>

        <div>
          <p className="font-semibold text-slate-900">{author}</p>
          <p className="text-sm text-slate-500">{role}</p>
        </div>
      </div>

      {/* Subtle gradient overlay on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-slate-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </motion.div>
  );
}

export default TestimonialCard;
