// A classe "dark" no <html> é o que troca as cores (veja index.css).
import { useState } from "react";
import { Button } from "./ui/button";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));

  function toggleTheme() {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    setIsDark(next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Sem armazenamento, o tema vale só até fechar a aba.
    }
  }

  return (
    <Button variant="outline" className="ml-auto" aria-pressed={isDark} onClick={toggleTheme}>
      Modo escuro
    </Button>
  );
}
