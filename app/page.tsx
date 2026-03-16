"use client";

import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/stripe/Header";
import Hero from "@/components/stripe/Hero";
import Features from "@/components/stripe/Features";
import Developers from "@/components/stripe/Developers";
import Testimonials from "@/components/stripe/Testimonials";
import { CTA } from "@/components/stripe/CTA";
import Footer from "@/components/stripe/Footer";

export default function HomePage() {
  return (
    <AnimatePresence mode="wait">
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="relative"
      >
        {/* Global smooth scroll */}
        <style jsx global>{`
          html {
            scroll-behavior: smooth;
          }
        `}</style>

        {/* Sticky Header */}
        <Header />

        {/* Hero Section - Full viewport height */}
        <section id="hero" className="min-h-screen pt-16 lg:pt-20">
          <Hero />
        </section>

        {/* Features Section - Dark background */}
        <section id="features">
          <Features />
        </section>

        {/* Developers Section - Dark background continuation */}
        <section id="developers">
          <Developers />
        </section>

        {/* Testimonials Section - Light background */}
        <section id="testimonials">
          <Testimonials />
        </section>

        {/* CTA Section - Dark background */}
        <section id="cta">
          <CTA />
        </section>

        {/* Footer - Darkest background */}
        <Footer />
      </motion.main>
    </AnimatePresence>
  );
}
