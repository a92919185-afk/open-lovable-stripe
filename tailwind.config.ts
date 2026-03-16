/**
 * Stripe-Inspired Tailwind Configuration
 * Minimalist, modern design system
 */

/* eslint-disable @typescript-eslint/no-require-imports */
import defaultTheme from "tailwindcss/defaultTheme";
import type { Config } from "tailwindcss";

// Generate numeric size utilities (0-1000px)
const sizes = Array.from({ length: 1001 }, (_, i) => i).reduce(
  (acc, curr) => {
    acc[curr] = `${curr}px`;
    return acc;
  },
  {
    max: "max-content",
    unset: "unset",
    full: "100%",
    inherit: "inherit",
    "1/2": "50%",
    "1/3": "33.3%",
    "2/3": "66.6%",
    "1/4": "25%",
    "1/6": "16.6%",
    "2/6": "33.3%",
    "3/6": "50%",
    "4/6": "66.6%",
    "5/6": "83.3%",
    screen: "100vh",
    "screen-w": "100vw",
  } as Record<string, string>
);

// Generate opacity utilities (0-100)
const opacities = Array.from({ length: 101 }, (_, i) => i).reduce(
  (acc, curr) => {
    acc[curr] = curr / 100 + "";
    return acc;
  },
  {} as Record<string, string>
);

// Generate transition duration utilities (0-3000ms in 50ms steps)
const transitionDurations = Array.from({ length: 61 }, (_, i) => i).reduce(
  (acc, curr) => {
    acc[curr] = `${curr * 50}ms`;
    return acc;
  },
  {} as Record<string, string>
);

const themeConfig: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/stripe/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components-new/**/*.{js,ts,jsx,tsx,mdx}",
    "./styling-reference/ai-ready-website/app/**/*.{ts,tsx}",
    "./styling-reference/ai-ready-website/components/**/*.{ts,tsx}",
    "./styling-reference/ai-ready-website/components-new/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1440px",
      },
    },
    extend: {
      /* -------------------------------------------------------------------------
         Colors - Stripe-inspired palette
         ------------------------------------------------------------------------- */
      colors: {
        // Brand Colors
        purple: {
          50: "#faf5ff",
          100: "#f3e8ff",
          200: "#e9d5ff",
          300: "#d8b4fe",
          400: "#c084fc",
          500: "#8b5cf6",
          600: "#7c3aed",
          700: "#6d28d9",
          800: "#5b21b6",
          900: "#4c1d95",
          950: "#2e1065",
        },
        blue: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a",
          950: "#172554",
        },
        cyan: {
          50: "#ecfeff",
          100: "#cffafe",
          200: "#a5f3fc",
          300: "#67e8f9",
          400: "#22d3ee",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490",
          800: "#155e75",
          900: "#164e63",
          950: "#083344",
        },
        // Dark theme backgrounds
        dark: {
          primary: "#0a0a0f",
          secondary: "#12121a",
          tertiary: "#1a1a24",
          elevated: "#22222e",
        },
        // Semantic colors
        success: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d",
          950: "#052e16",
        },
        warning: {
          50: "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
          800: "#92400e",
          900: "#78350f",
          950: "#451a03",
        },
        error: {
          50: "#fef2f2",
          100: "#fee2e2",
          200: "#fecaca",
          300: "#fca5a5",
          400: "#f87171",
          500: "#ef4444",
          600: "#dc2626",
          700: "#b91c1c",
          800: "#991b1b",
          900: "#7f1d1d",
          950: "#450a0a",
        },
        // Shadcn/ui compatible colors
        border: "hsl(var(--border, 240 3.7% 15.9%))",
        input: "hsl(var(--input, 240 3.7% 15.9%))",
        ring: "hsl(var(--ring, 262.1 83.3% 57.8%))",
        background: "hsl(var(--background, 240 10% 3.9%))",
        foreground: "hsl(var(--foreground, 0 0% 98%))",
        primary: {
          DEFAULT: "hsl(var(--primary, 262.1 83.3% 57.8%))",
          foreground: "hsl(var(--primary-foreground, 0 0% 98%))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary, 240 3.7% 15.9%))",
          foreground: "hsl(var(--secondary-foreground, 0 0% 98%))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive, 0 62.8% 30.6%))",
          foreground: "hsl(var(--destructive-foreground, 0 0% 98%))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted, 240 3.7% 15.9%))",
          foreground: "hsl(var(--muted-foreground, 240 5% 64.9%))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent, 240 3.7% 15.9%))",
          foreground: "hsl(var(--accent-foreground, 0 0% 98%))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover, 240 10% 3.9%))",
          foreground: "hsl(var(--popover-foreground, 0 0% 98%))",
        },
        card: {
          DEFAULT: "hsl(var(--card, 240 10% 3.9%))",
          foreground: "hsl(var(--card-foreground, 0 0% 98%))",
        },
      },
      /* -------------------------------------------------------------------------
         Typography
         ------------------------------------------------------------------------- */
      fontFamily: {
        sans: ["Inter", "var(--font-geist-sans)", ...defaultTheme.fontFamily.sans],
        mono: ["SF Mono", "var(--font-geist-mono)", ...defaultTheme.fontFamily.mono],
        display: ["Inter", ...defaultTheme.fontFamily.sans],
      },
      fontSize: {
        // Additional sizes
        "2xs": ["0.625rem", { lineHeight: "0.875rem" }],
        // Stripe-style display sizes
        "display-1": ["4.5rem", { lineHeight: "1", letterSpacing: "-0.02em", fontWeight: "600" }],
        "display-2": ["3.75rem", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "600" }],
        "display-3": ["3rem", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "600" }],
        // Title sizes
        "title-h1": ["3.75rem", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "600" }],
        "title-h2": ["3rem", { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "600" }],
        "title-h3": ["2.25rem", { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "600" }],
        "title-h4": ["1.875rem", { lineHeight: "1.3", letterSpacing: "-0.01em", fontWeight: "600" }],
        "title-h5": ["1.5rem", { lineHeight: "1.4", letterSpacing: "-0.01em", fontWeight: "600" }],
        "title-h6": ["1.25rem", { lineHeight: "1.4", letterSpacing: "-0.01em", fontWeight: "600" }],
        // Body sizes
        "body-xl": ["1.25rem", { lineHeight: "1.75rem", letterSpacing: "0", fontWeight: "400" }],
        "body-lg": ["1.125rem", { lineHeight: "1.75rem", letterSpacing: "0", fontWeight: "400" }],
        "body-md": ["1rem", { lineHeight: "1.5rem", letterSpacing: "0", fontWeight: "400" }],
        "body-sm": ["0.875rem", { lineHeight: "1.25rem", letterSpacing: "0", fontWeight: "400" }],
        "body-xs": ["0.75rem", { lineHeight: "1rem", letterSpacing: "0", fontWeight: "400" }],
        // Label sizes
        "label-lg": ["1rem", { lineHeight: "1.5rem", letterSpacing: "0", fontWeight: "500" }],
        "label-md": ["0.875rem", { lineHeight: "1.25rem", letterSpacing: "0", fontWeight: "500" }],
        "label-sm": ["0.75rem", { lineHeight: "1rem", letterSpacing: "0.01em", fontWeight: "500" }],
        "label-xs": ["0.625rem", { lineHeight: "0.875rem", letterSpacing: "0.02em", fontWeight: "500" }],
        // Mono sizes
        "mono-md": ["0.875rem", { lineHeight: "1.5rem", letterSpacing: "0", fontWeight: "400" }],
        "mono-sm": ["0.75rem", { lineHeight: "1.25rem", letterSpacing: "0", fontWeight: "400" }],
        "mono-xs": ["0.625rem", { lineHeight: "1rem", letterSpacing: "0", fontWeight: "400" }],
      },
      lineHeight: {
        none: "1",
        tight: "1.25",
        snug: "1.375",
        normal: "1.5",
        relaxed: "1.625",
        loose: "2",
      },
      letterSpacing: {
        tighter: "-0.05em",
        tight: "-0.025em",
        normal: "0",
        wide: "0.025em",
        wider: "0.05em",
        widest: "0.1em",
      },
      /* -------------------------------------------------------------------------
         Spacing
         ------------------------------------------------------------------------- */
      spacing: {
        ...sizes,
        "root": "var(--root-padding)",
        // Named spacing
        "4.5": "1.125rem",
        "5.5": "1.375rem",
        "7.5": "1.875rem",
        "8.5": "2.125rem",
        "9.5": "2.375rem",
        "10.5": "2.625rem",
        "11.5": "2.875rem",
      },
      width: sizes,
      maxWidth: {
        ...sizes,
        "container-sm": "640px",
        "container-md": "768px",
        "container-lg": "1024px",
        "container-xl": "1280px",
        "container-2xl": "1440px",
        "container-max": "1440px",
      },
      height: sizes,
      maxHeight: sizes,
      minHeight: sizes,
      minWidth: sizes,
      /* -------------------------------------------------------------------------
         Border Radius
         ------------------------------------------------------------------------- */
      borderRadius: {
        "4": "4px",
        "6": "6px",
        "8": "8px",
        "10": "10px",
        "12": "12px",
        "14": "14px",
        "16": "16px",
        "20": "20px",
        "24": "24px",
        "28": "28px",
        "32": "32px",
        "40": "40px",
        "48": "48px",
        "64": "64px",
        inherit: "inherit",
      },
      /* -------------------------------------------------------------------------
         Shadows
         ------------------------------------------------------------------------- */
      boxShadow: {
        // Subtle shadows
        "sm": "0 1px 2px 0 rgba(0, 0, 0, 0.3)",
        "md": "0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -2px rgba(0, 0, 0, 0.2)",
        "lg": "0 10px 15px -3px rgba(0, 0, 0, 0.3), 0 4px 6px -4px rgba(0, 0, 0, 0.2)",
        "xl": "0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 8px 10px -6px rgba(0, 0, 0, 0.2)",
        "2xl": "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
        "inner": "inset 0 2px 4px 0 rgba(0, 0, 0, 0.3)",
        // Glow shadows
        "glow-sm": "0 0 20px rgba(139, 92, 246, 0.3)",
        "glow-md": "0 0 40px rgba(139, 92, 246, 0.4)",
        "glow-lg": "0 0 60px rgba(139, 92, 246, 0.5)",
        "glow-blue": "0 0 40px rgba(59, 130, 246, 0.4)",
        "glow-cyan": "0 0 40px rgba(34, 211, 238, 0.4)",
        // Card shadows
        "card": "0 4px 20px rgba(0, 0, 0, 0.2)",
        "card-hover": "0 8px 30px rgba(0, 0, 0, 0.3)",
        // Input shadows
        "input-focus": "0 0 0 3px rgba(139, 92, 246, 0.1)",
      },
      /* -------------------------------------------------------------------------
         Animations
         ------------------------------------------------------------------------- */
      animation: {
        // Fade animations
        "fade-in": "fadeIn 0.3s ease-out forwards",
        "fade-in-up": "fadeInUp 0.3s ease-out forwards",
        "fade-in-down": "fadeInDown 0.3s ease-out forwards",
        "fade-in-left": "fadeInLeft 0.3s ease-out forwards",
        "fade-in-right": "fadeInRight 0.3s ease-out forwards",
        // Slide animations
        "slide-in-left": "slideInLeft 0.3s ease-out forwards",
        "slide-in-right": "slideInRight 0.3s ease-out forwards",
        "slide-in-up": "slideInUp 0.3s ease-out forwards",
        "slide-in-down": "slideInDown 0.3s ease-out forwards",
        // Scale animations
        "scale-in": "scaleIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards",
        "scale-out": "scaleOut 0.2s ease-in forwards",
        // Other animations
        "float": "float 3s ease-in-out infinite",
        "pulse": "pulse 2s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite",
        "shimmer": "shimmer 2s infinite",
        "spin": "spin 1s linear infinite",
        "bounce": "bounce 1s ease-in-out infinite",
        "ping": "ping 1s cubic-bezier(0, 0, 0.2, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeInDown: {
          "0%": { opacity: "0", transform: "translateY(-20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeInLeft: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        fadeInRight: {
          "0%": { opacity: "0", transform: "translateX(20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInDown: {
          "0%": { opacity: "0", transform: "translateY(-30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        scaleOut: {
          "0%": { opacity: "1", transform: "scale(1)" },
          "100%": { opacity: "0", transform: "scale(0.95)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(139, 92, 246, 0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(139, 92, 246, 0.6)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        spin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        bounce: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-25%)" },
        },
        ping: {
          "75%, 100%": { transform: "scale(2)", opacity: "0" },
        },
      },
      /* -------------------------------------------------------------------------
         Transitions
         ------------------------------------------------------------------------- */
      transitionDuration: {
        ...transitionDurations,
        "400": "400ms",
        "600": "600ms",
        "800": "800ms",
        "900": "900ms",
        "1000": "1000ms",
        "2000": "2000ms",
        "3000": "3000ms",
      },
      transitionTimingFunction: {
        "default": "cubic-bezier(0.4, 0, 0.2, 1)",
        "linear": "linear",
        "in": "cubic-bezier(0.4, 0, 1, 1)",
        "out": "cubic-bezier(0, 0, 0.2, 1)",
        "in-out": "cubic-bezier(0.4, 0, 0.2, 1)",
        "spring": "cubic-bezier(0.175, 0.885, 0.32, 1.275)",
      },
      /* -------------------------------------------------------------------------
         Backdrop Filter
         ------------------------------------------------------------------------- */
      backdropBlur: {
        xs: "2px",
      },
      /* -------------------------------------------------------------------------
         Screens
         ------------------------------------------------------------------------- */
      screens: {
        xs: { min: "390px" },
        "xs-max": { max: "389px" },
        sm: { min: "640px" },
        "sm-max": { max: "639px" },
        md: { min: "768px" },
        "md-max": { max: "767px" },
        lg: { min: "1024px" },
        "lg-max": { max: "1023px" },
        xl: { min: "1280px" },
        "xl-max": { max: "1279px" },
        "2xl": { min: "1440px" },
        "2xl-max": { max: "1439px" },
      },
      /* -------------------------------------------------------------------------
         Z-Index
         ------------------------------------------------------------------------- */
      zIndex: {
        base: "0",
        dropdown: "1000",
        sticky: "1020",
        fixed: "1030",
        "modal-backdrop": "1040",
        modal: "1050",
        popover: "1060",
        tooltip: "1070",
        toast: "1080",
      },
    },
  },
  plugins: [
    // Custom utilities
    ({ addUtilities, matchUtilities }: any) => {
      addUtilities({
        // Text gradient
        ".text-gradient": {
          "background": "linear-gradient(135deg, #8b5cf6 0%, #3b82f6 50%, #22d3ee 100%)",
          "-webkit-background-clip": "text",
          "-webkit-text-fill-color": "transparent",
          "background-clip": "text",
        },
        // Glass morphism
        ".glass": {
          "background": "rgba(255, 255, 255, 0.05)",
          "backdrop-filter": "blur(20px)",
          "-webkit-backdrop-filter": "blur(20px)",
          "border": "1px solid rgba(255, 255, 255, 0.1)",
        },
        ".glass-strong": {
          "background": "rgba(255, 255, 255, 0.1)",
          "backdrop-filter": "blur(40px)",
          "-webkit-backdrop-filter": "blur(40px)",
          "border": "1px solid rgba(255, 255, 255, 0.2)",
        },
        ".glass-subtle": {
          "background": "rgba(255, 255, 255, 0.02)",
          "backdrop-filter": "blur(10px)",
          "-webkit-backdrop-filter": "blur(10px)",
          "border": "1px solid rgba(255, 255, 255, 0.05)",
        },
        // Layout helpers
        ".center-x": {
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
        },
        ".center-y": {
          position: "absolute",
          top: "50%",
          transform: "translateY(-50%)",
        },
        ".center": {
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
        },
        ".flex-center": {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        },
        // Mask utilities
        ".mask-border": {
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          "mask-composite": "exclude",
          "-webkit-mask": "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          "-webkit-mask-composite": "xor",
          "pointer-events": "none",
        },
        // Gradient backgrounds
        ".gradient-bg": {
          background: "linear-gradient(135deg, #8b5cf6 0%, #3b82f6 50%, #22d3ee 100%)",
        },
        ".gradient-hero": {
          background: "linear-gradient(180deg, #0f0f1a 0%, #1a1a2e 50%, #16213e 100%)",
        },
        // Text balance
        ".text-balance": {
          "text-wrap": "balance",
        },
        // Hide scrollbar
        ".scrollbar-hide": {
          "-ms-overflow-style": "none",
          "scrollbar-width": "none",
        },
        ".scrollbar-hide::-webkit-scrollbar": {
          display: "none",
        },
      });

      // Center width/height utilities
      matchUtilities(
        {
          cw: (value: string) => {
            const width = parseInt(value);
            return {
              width: value,
              left: `calc(50% - ${width / 2}px)`,
            };
          },
          ch: (value: string) => {
            const height = parseInt(value);
            return {
              height: value,
              top: `calc(50% - ${height / 2}px)`,
            };
          },
          cs: (value: string) => {
            const size = parseInt(value);
            return {
              width: size,
              height: size,
              left: `calc(50% - ${size / 2}px)`,
              top: `calc(50% - ${size / 2}px)`,
            };
          },
        },
        { values: sizes }
      );
    },
    // External plugins
    require("tailwind-gradient-mask-image"),
    require("@tailwindcss/typography"),
  ],
};

export default themeConfig;
