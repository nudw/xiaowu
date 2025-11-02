"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const themes: Array<{ label: string; value: "light" | "dark" | "system" }> = [
  { label: "Light", value: "light" },
  { label: "Dark", value: "dark" },
  { label: "System", value: "system" },
];

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();

  const cycleTheme = React.useCallback(() => {
    const currentIndex = themes.findIndex((candidate) => candidate.value === theme);
    const nextTheme = themes[(currentIndex + 1) % themes.length]?.value ?? "system";
    setTheme(nextTheme);
  }, [theme, setTheme]);

  const nextTheme = React.useMemo(() => {
    const currentIndex = themes.findIndex((candidate) => candidate.value === theme);
    return themes[(currentIndex + 1) % themes.length];
  }, [theme]);

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={cycleTheme}
      className={cn("relative", className)}
      aria-label={`Toggle theme. Next: ${nextTheme?.label ?? "System"}`}
      title={`Toggle theme. Next: ${nextTheme?.label ?? "System"}`}
    >
      <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
