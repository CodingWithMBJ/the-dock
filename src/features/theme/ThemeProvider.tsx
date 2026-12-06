import { useEffect, useState, type ReactNode } from "react";
import type { Theme } from "./types";
import { ThemeContext } from "./ThemeContext";

interface ThemeProviderProps {
  children: ReactNode;
}

const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [theme, setTheme] = useState<Theme>(() => {
    const initialTheme = document.documentElement.getAttribute("data-theme");

    if (initialTheme === "dark" || initialTheme === "light") {
      return initialTheme;
    }
    return "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);

    try {
      localStorage.setItem("the-dock-theme", newTheme);
    } catch (error) {
      console.error("Error saving theme to localStorage:", error);
    }
  };
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
