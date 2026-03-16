"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { TestimonialCard } from "./TestimonialCard";
import { LogoCloud } from "./LogoCloud";

interface StatItemProps {
  value: string;
  label: string;
  delay?: number;
}

function AnimatedCounter({
  target,
  suffix = "",
  delay = 0,
}: {
  target: number;
  suffix?: string;
  delay?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    const timeout = setTimeout(() => {
      const duration = 2000;
      const steps = 60;
      const increment = target / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }, delay);

    return () => clearTimeout(timeout);
  }, [isInView, target, delay]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

function StatItem({ value, label, delay = 0 }: StatItemProps) {
  // Parse value to extract number and suffix
  const match = value.match(/([\d.]+)(.*)/);
  const numValue = match ? parseFloat(match[1]) : 0;
  const suffix = match ? match[2] : "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: delay * 0.1, ease: [0.25, 0.4, 0.25, 1] }}
      className="text-center"
    >
      <div className="text-4xl sm:text-5xl font-bold text-slate-900 mb-2 tracking-tight">
        <AnimatedCounter target={numValue} suffix={suffix} delay={delay * 200} />
      </div>
      <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">
        {label}
      </p>
    </motion.div>
  );
}

const testimonials = [
  {
    quote:
      "Nexus has been instrumental in helping us scale our payments infrastructure globally.",
    author: "Sarah Chen",
    role: "CTO, TechFlow",
    company: "TechFlow",
  },
  {
    quote:
      "The developer experience is unmatched. We integrated payments in a single day.",
    author: "Marcus Johnson",
    role: "VP Engineering, ScaleUp",
    company: "ScaleUp",
  },
  {
    quote:
      "Enterprise-grade security with startup-friendly pricing. Best of both worlds.",
    author: "Elena Rodriguez",
    role: "CFO, GrowthCo",
    company: "GrowthCo",
  },
];

const stats = [
  { value: "10M+", label: "Businesses" },
  { value: "135+", label: "Currencies" },
  { value: "46+", label: "Countries" },
];

interface TestimonialsProps {
  className?: string;
}

export function Testimonials({ className }: TestimonialsProps) {
  return (
    <section
      className={cn(
        "relative py-24 sm:py-32",
        "bg-white",
        className
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-4">
            Trusted Worldwide
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Powering the future of payments
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Join millions of businesses that trust Nexus to handle their payments
            securely and efficiently.
          </p>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 mb-20">
          {stats.map((stat, index) => (
            <StatItem
              key={stat.label}
              value={stat.value}
              label={stat.label}
              delay={index}
            />
          ))}
        </div>

        {/* Logo cloud */}
        <div className="mb-20">
          <LogoCloud />
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.author}
              quote={testimonial.quote}
              author={testimonial.author}
              role={testimonial.role}
              company={testimonial.company}
              index={index}
            />
          ))}
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
          className="mt-20 text-center"
        >
          <p className="text-sm text-slate-500 mb-6">
            Trusted by leading companies around the world
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {["SOC 2 Type II", "PCI DSS Level 1", "GDPR Compliant", "ISO 27001"].map(
              (badge) => (
                <div
                  key={badge}
                  className={cn(
                    "flex items-center gap-2",
                    "px-4 py-2 rounded-full",
                    "bg-slate-100",
                    "text-slate-600 text-sm font-medium",
                    "transition-all duration-300",
                    "hover:bg-slate-200 hover:text-slate-800"
                  )}
                >
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  {badge}
                </div>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Testimonials;
