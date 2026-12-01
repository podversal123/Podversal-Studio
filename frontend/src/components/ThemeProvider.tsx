"use client";

import { createContext, useContext, useEffect } from "react";

/* The site is dark only. The context stays so components that read `theme` keep working. */
const ThemeContext = createContext<{ theme: "dark" }>({ theme: "dark" });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.add("dark");
    try { localStorage.removeItem("podversal-theme"); } catch {}
  }, []);
  return <ThemeContext.Provider value={{ theme: "dark" }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
