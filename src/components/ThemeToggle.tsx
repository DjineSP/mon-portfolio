"use client";

import type { MouseEvent } from "react";
import { Moon, Sun } from "lucide-react";

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  } catch {
    // Stockage indisponible (navigation privée) : le choix vaut pour cette visite.
  }
}

export function ThemeToggle() {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduceMotion) {
      toggleTheme();
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const { style } = document.documentElement;
    style.setProperty("--theme-x", `${x}px`);
    style.setProperty("--theme-y", `${y}px`);
    style.setProperty("--theme-r", `${radius}px`);
    document.startViewTransition(toggleTheme);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Changer de thème (clair ou sombre)"
      className="theme-toggle"
    >
      <Moon className="size-5 dark:hidden" />
      <Sun className="hidden size-5 dark:block" />
    </button>
  );
}
