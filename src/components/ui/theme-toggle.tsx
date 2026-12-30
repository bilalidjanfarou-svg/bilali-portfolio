
"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  // Évite les différences entre rendu serveur et navigateur
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Affichage neutre pendant le chargement
  if (!mounted) {
    return (
      <button
        aria-label="Chargement du thème"
        className="rounded-lg p-2"
        disabled
      >
        <Sun size={21} />
      </button>
    );
  }

  // Détermine si le thème sombre est actif
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Activer le thème clair" : "Activer le thème sombre"}
      title={isDark ? "Mode clair" : "Mode sombre"}
      className="rounded-xl border border-slate-200 p-2
        transition-all duration-300 hover:border-blue-500
        hover:bg-blue-500/10 dark:border-white/20"
    >
      {isDark ? (
        <Sun size={21} className="text-yellow-400" />
      ) : (
        <Moon size={21} className="text-blue-600" />
      )}
    </button>
  );
}
