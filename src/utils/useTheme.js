import { useCallback, useEffect, useState } from "react";

const THEME_STORAGE_KEY = "portfolioTheme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

export const THEME_MODES = ["light", "dark", "system"];

const readStoredMode = () => {
  const storedMode = localStorage.getItem(THEME_STORAGE_KEY);
  return THEME_MODES.includes(storedMode) ? storedMode : "system";
};

const resolveTheme = (mode) => {
  if (mode !== "system") return mode;
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
};

export const useTheme = () => {
  const [themeMode, setThemeMode] = useState(readStoredMode);

  const applyTheme = useCallback((mode) => {
    document.documentElement.setAttribute("data-theme", resolveTheme(mode));
  }, []);

  useEffect(() => {
    applyTheme(themeMode);
    localStorage.setItem(THEME_STORAGE_KEY, themeMode);

    const mediaQuery = window.matchMedia(DARK_QUERY);
    const handleSystemChange = () => {
      if (themeMode === "system") applyTheme("system");
    };
    mediaQuery.addEventListener("change", handleSystemChange);
    return () => mediaQuery.removeEventListener("change", handleSystemChange);
  }, [themeMode, applyTheme]);

  return { themeMode, setThemeMode };
};
