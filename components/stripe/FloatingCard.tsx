"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FloatingCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  floatDuration?: number;
  floatDistance?: number;
}

export function FloatingCard({
  children,
  className,
  delay = 0,
  floatDuration = 3,
  floatDistance = 10,
}: FloatingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.175, 0.885, 0.32, 1.275],
      }}
      className={cn(
        "glass rounded-16 p-4 shadow-card",
        className
      )}
    >
      <motion.div
        animate={{
          y: [0, -floatDistance, 0],
        }}
        transition={{
          duration: floatDuration,
          repeat: Infinity,
          repeatType: "loop",
          ease: "easeInOut",
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

interface PaymentNotificationProps {
  amount?: string;
  customer?: string;
  delay?: number;
  className?: string;
}

export function PaymentNotification({
  amount = "$124.00",
  customer = "Sarah M.",
  delay = 0,
  className,
}: PaymentNotificationProps) {
  return (
    <FloatingCard delay={delay} className={cn("w-[220px]", className)}>
      <div className="flex items-center gap-3">
        <div className="relative">
          <motion.div
            className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-white text-sm font-semibold">
              {customer.split(" ").map(n => n[0]).join("")}
            </span>
          </motion.div>
          <motion.div
            className="absolute -bottom-1 -right-1 w-5 h-5 bg-success-500 rounded-full flex items-center justify-center border-2 border-[#1a1a24]"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: delay + 0.3, type: "spring", stiffness: 500 }}
          >
            <svg
              className="w-3 h-3 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </motion.div>
        </div>
        <div className="flex-1">
          <p className="text-white text-sm font-medium">Payment received</p>
          <p className="text-white/60 text-xs">{amount} from {customer}</p>
        </div>
      </div>
    </FloatingCard>
  );
}

interface APIResponseCardProps {
  delay?: number;
  className?: string;
}

export function APIResponseCard({ delay = 0, className }: APIResponseCardProps) {
  return (
    <FloatingCard delay={delay} floatDuration={4} floatDistance={8} className={cn("w-[260px]", className)}>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-success-400 text-xs font-mono">200 OK</span>
          <span className="text-white/40 text-xs">JSON</span>
        </div>
        <div className="bg-dark-tertiary rounded-8 p-3 font-mono text-xs space-y-1">
          <div className="text-purple-400">{"{"}</div>
          <div className="pl-3 text-white/80">
            <span className="text-cyan-400">"status"</span>
            <span className="text-white/40">: </span>
            <span className="text-success-400">"success"</span>
            <span className="text-white/40">,</span>
          </div>
          <div className="pl-3 text-white/80">
            <span className="text-cyan-400">"payment_id"</span>
            <span className="text-white/40">: </span>
            <span className="text-orange-400">"pi_3O..."</span>
          </div>
          <div className="text-purple-400">{"}"}</div>
        </div>
      </div>
    </FloatingCard>
  );
}

interface ChartCardProps {
  delay?: number;
  className?: string;
}

export function ChartCard({ delay = 0, className }: ChartCardProps) {
  const bars = [40, 65, 45, 80, 55, 90, 70];
  
  return (
    <FloatingCard delay={delay} floatDuration={3.5} floatDistance={6} className={cn("w-[200px]", className)}>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-white/80 text-sm font-medium">Revenue</span>
          <span className="text-success-400 text-xs font-semibold">+24%</span>
        </div>
        <div className="flex items-end gap-2 h-16">
          {bars.map((height, i) => (
            <motion.div
              key={i}
              className="flex-1 bg-gradient-to-t from-purple-600 to-purple-400 rounded-t-sm"
              initial={{ height: 0 }}
              animate={{ height: `${height}%` }}
              transition={{
                delay: delay + 0.5 + i * 0.1,
                duration: 0.5,
                ease: "easeOut",
              }}
            />
          ))}
        </div>
      </div>
    </FloatingCard>
  );
}
