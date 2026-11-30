import { useEffect, useState } from "react";
import { parseTheme, THEME_STORAGE_KEY, type ThemePreference } from "./domain/theme";

const readTheme = (): ThemePreference => {
  try {
    return parseTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return "system"; // storage blocked
  }
};

/**
 * The colour theme choice. Sets data-theme on <html> ("light" or "dark"; removed for
 * "system") and remembers it in this browser. The CSS does the rest.
 */
export const useTheme = () => {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", theme);
    try {
      if (theme === "system") window.localStorage.removeItem(THEME_STORAGE_KEY);
      else window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Not persisted; the choice still applies for this visit.
    }
  }, [theme]);

  return [theme, setTheme] as const;
};
