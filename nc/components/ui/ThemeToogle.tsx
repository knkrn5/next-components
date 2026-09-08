"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";

const THEME_CHANGE_EVENT = "theme-change";

function getPreferredTheme() {
  if (
    globalThis.localStorage === undefined ||
    globalThis.matchMedia === undefined
  ) {
    return false;
  }

  return (
    localStorage.theme === "dark" ||
    (!localStorage.theme &&
      globalThis.matchMedia("(prefers-color-scheme: dark)").matches)
  );
}

function getServerThemeSnapshot() {
  return false;
}

function subscribeToThemeChanges(onStoreChange: () => void) {
  if (globalThis.window === undefined) {
    return () => {};
  }

  const mediaQuery = globalThis.matchMedia("(prefers-color-scheme: dark)");

  globalThis.addEventListener("storage", onStoreChange);
  globalThis.addEventListener(THEME_CHANGE_EVENT, onStoreChange);
  mediaQuery.addEventListener("change", onStoreChange);

  return () => {
    globalThis.removeEventListener("storage", onStoreChange);
    globalThis.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
    mediaQuery.removeEventListener("change", onStoreChange);
  };
}

export default function ThemeToggle() {
  const isDarkTheme = useSyncExternalStore(
    subscribeToThemeChanges,
    getPreferredTheme,
    getServerThemeSnapshot,
  );

  const handleThemeToggle = () => {
    const nextIsDarkTheme = !isDarkTheme;

    document.documentElement.classList.toggle("dark", nextIsDarkTheme);
    localStorage.theme = nextIsDarkTheme ? "dark" : "light";
    globalThis.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkTheme);
  }, [isDarkTheme]);

  const nextTheme = isDarkTheme ? "light" : "dark";

  return (
    <button
      type="button"
      title={`Switch to ${nextTheme} theme`}
      onClick={handleThemeToggle}
      aria-label={`Switch to ${nextTheme} theme`}
      className={`group init-button flex size-10 items-center justify-center rounded-lg border border-white shadow-one transition hover:-translate-y-1`}
    >
      {isDarkTheme ? (
        <Sun size={24} />
      ) : (
        <Moon
          size={24}
          className="transition-transform duration-300 group-hover:rotate-180"
        />
      )}
    </button>
  );
}
