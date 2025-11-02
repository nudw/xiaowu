import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";
import animate from "tailwindcss-animate";
import typography from "@tailwindcss/typography";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./pages/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", ...defaultTheme.fontFamily.sans],
        mono: ["var(--font-mono)", ...defaultTheme.fontFamily.mono],
        display: ["var(--font-display)", ...defaultTheme.fontFamily.sans],
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: "65ch",
            color: "hsl(var(--foreground))",
            a: {
              color: "hsl(var(--primary))",
              fontWeight: "500",
              textDecoration: "none",
              '&:hover': {
                textDecoration: "underline",
              },
            },
            h1: {
              fontFamily: "var(--font-display)",
              fontWeight: "700",
              letterSpacing: "-0.025em",
            },
            h2: {
              fontFamily: "var(--font-display)",
              fontWeight: "700",
              letterSpacing: "-0.02em",
            },
            h3: {
              fontFamily: "var(--font-display)",
              fontWeight: "600",
            },
            blockquote: {
              fontStyle: "italic",
              color: "hsl(var(--muted-foreground))",
              borderLeftColor: "hsl(var(--primary))",
            },
            code: {
              fontFamily: "var(--font-mono)",
              padding: "0.2rem 0.4rem",
              borderRadius: "0.375rem",
              backgroundColor: "hsl(var(--muted))",
              color: "hsl(var(--muted-foreground))",
            },
          },
        },
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "slide-up": {
          from: { transform: "translateY(0.75rem)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-100%)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.6s ease forwards",
        "slide-up": "slide-up 0.4s ease forwards",
        marquee: "marquee 20s linear infinite",
        "pulse-slow": "pulse 3s ease-in-out infinite",
      },
      backgroundImage: {
        "radial-gradient":
          "radial-gradient(circle at 10% 20%, hsl(var(--primary) / 0.15), transparent 55%)",
        "accent-gradient":
          "linear-gradient(135deg, hsl(var(--accent) / 0.2), transparent 70%)",
      },
    },
  },
  plugins: [typography, animate],
};

export default config;
