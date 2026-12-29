"use client";

import { useSyncExternalStore } from "react";

import {
  THEME_STORAGE_KEY,
  getServerThemeSnapshot,
  getThemeSnapshot,
  subscribeTheme,
  type ThemeName,
} from "@/lib/theme";

function applyTheme(theme: ThemeName) {
  const root = document.documentElement;
  if (theme === "ink") root.dataset.theme = "ink";
  else delete root.dataset.theme;

  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Private browsing can block storage; the toggle still works for this visit.
  }
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);
  const isInk = theme === "ink";

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next: ThemeName = isInk ? "field" : "ink";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || typeof document.startViewTransition !== "function") {
      applyTheme(next);
      return;
    }

    // Wipe the new palette outward from the button.
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = bounds.left + bounds.width / 2;
    const y = bounds.top + bounds.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const transition = document.startViewTransition(() => applyTheme(next));
    transition.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          {
            duration: 700,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {});
  };

  return (
    <button
      aria-label={isInk ? "Switch to the orange theme" : "Switch to the dark theme"}
      aria-pressed={isInk}
      className="icon-button theme-toggle"
      onClick={toggle}
      type="button"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <circle cx="12" cy="12" fill="none" r="9.25" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 2.75a9.25 9.25 0 0 1 0 18.5Z" fill="currentColor" />
      </svg>
    </button>
  );
}
