"use client";

import { useDivinationStore } from "@/store/divination";
import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect } from "react";

export function ThemeToggle() {
  const { theme, toggleTheme } = useDivinationStore();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={toggleTheme}
      className="w-10 h-10 rounded-xl flex items-center justify-center border border-zinc-200/60 dark:border-zinc-700/40 bg-white/80 dark:bg-zinc-800/80 backdrop-blur-sm hover:border-purple-300 dark:hover:border-purple-600 transition-colors"
      aria-label={theme === "dark" ? "切换亮色模式" : "切换暗色模式"}
    >
      {theme === "dark" ? (
        <Sun size={18} className="text-amber-400" />
      ) : (
        <Moon size={18} className="text-indigo-600" />
      )}
    </motion.button>
  );
}
