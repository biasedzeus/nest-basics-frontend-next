"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-[70px] h-[34px] rounded-xl bg-surface-container-high/40 animate-pulse border border-outline-variant/20" />
    );
  }

  return (
    <div className="flex items-center gap-1 bg-surface-container-high/60 backdrop-blur-sm p-1 rounded-xl border border-outline-variant/20">
      <button
        onClick={() => setTheme("light")}
        className={`p-1.5 rounded-lg transition-all flex items-center justify-center cursor-pointer ${
          theme === "light"
            ? "bg-primary text-on-primary shadow-sm"
            : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest"
        }`}
        title="Light Mode"
      >
        <span className="material-symbols-outlined text-[18px]">light_mode</span>
      </button>
      <button
        onClick={() => setTheme("dark")}
        className={`p-1.5 rounded-lg transition-all flex items-center justify-center cursor-pointer ${
          theme === "dark"
            ? "bg-primary text-on-primary shadow-sm"
            : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest"
        }`}
        title="Dark Mode"
      >
        <span className="material-symbols-outlined text-[18px]">dark_mode</span>
      </button>
    </div>
  );
}
