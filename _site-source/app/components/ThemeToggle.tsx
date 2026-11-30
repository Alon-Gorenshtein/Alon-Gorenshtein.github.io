"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "alon-theme";

export default function ThemeToggle({ language = "en" }: { language?: "en" | "he" }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    function syncPreference() {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(STORAGE_KEY);
      } catch {
        // The theme control also works when browser storage is unavailable.
        saved = document.documentElement.dataset.sessionTheme ?? null;
      }
      const nextDark = saved === "dark" || (saved !== "light" && system.matches);
      document.documentElement.dataset.theme = nextDark ? "dark" : "light";
      setDark(nextDark);
    }
    syncPreference();
    system.addEventListener("change", syncPreference);
    window.addEventListener("storage", syncPreference);
    return () => {
      system.removeEventListener("change", syncPreference);
      window.removeEventListener("storage", syncPreference);
    };
  }, []);

  function toggleTheme() {
    const nextDark = document.documentElement.dataset.theme !== "dark";
    const choice = nextDark ? "dark" : "light";
    document.documentElement.dataset.theme = choice;
    setDark(nextDark);
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      document.documentElement.dataset.sessionTheme = choice;
    }
  }

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={language === "he" ? (dark ? "מעבר לעיצוב בהיר" : "מעבר לעיצוב כהה") : (dark ? "Switch to light theme" : "Switch to dark theme")}
      aria-pressed={dark}
      onClick={toggleTheme}
    >
      <span className="theme-toggle-track" aria-hidden="true">
        <span className="theme-toggle-thumb" />
      </span>
      <span className="theme-toggle-label">{language === "he" ? (dark ? "כהה" : "בהיר") : (dark ? "Dark" : "Light")}</span>
    </button>
  );
}
