"use client";

import { useSyncExternalStore, useState } from "react";

const emptySubscribe = () => () => {};

export default function ThemeToggle() {
  const isMounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  const systemDark = useSyncExternalStore(
    (callback) => {
      const media = window.matchMedia("(prefers-color-scheme: dark)");
      media.addEventListener("change", callback);
      window.addEventListener("storage", callback);
      return () => {
        media.removeEventListener("change", callback);
        window.removeEventListener("storage", callback);
      };
    },
    () => {
      const stored = localStorage.getItem("theme");
      if (stored === "dark") return true;
      if (stored === "light") return false;
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    },
    () => false
  );

  const [overrideDark, setOverrideDark] = useState<boolean | null>(null);
  const dark = overrideDark !== null ? overrideDark : systemDark;

  const toggle = () => {
    const next = !dark;
    setOverrideDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  if (!isMounted) {
    return <div className="h-11 w-11" aria-hidden="true" />;
  }

  const label = dark ? "Beralih ke mode terang" : "Beralih ke mode gelap";

  return (
    <button
      id="theme-toggle"
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="flex h-11 w-11 cursor-pointer items-center justify-center transition-colors hover:text-[var(--accent-text)]"
    >
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        aria-hidden="true"
      >
        {dark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path
              strokeLinecap="round"
              d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
            />
          </>
        ) : (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 13.2A8.5 8.5 0 1 1 10.8 3a6.8 6.8 0 0 0 10.2 10.2Z"
          />
        )}
      </svg>
    </button>
  );
}
