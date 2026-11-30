/** The user's colour theme choice. "system" follows the operating system's light/dark setting. */
export type ThemePreference = "system" | "light" | "dark";

/** Order the toggle cycles through. */
export const THEMES: readonly ThemePreference[] = ["system", "light", "dark"];

/** localStorage key. public/theme-init.js reads the same key before the app loads. */
export const THEME_STORAGE_KEY = "cip.theme";

export const themeLabels: Record<ThemePreference, string> = {
  system: "System",
  light: "Light",
  dark: "Dark",
};

/** Anything unknown (missing, old or tampered-with storage) falls back to "system". */
export const parseTheme = (raw: unknown): ThemePreference =>
  THEMES.find((t) => t === raw) ?? "system";

/** The next theme in the cycle: system → light → dark → system. */
export const nextTheme = (current: ThemePreference): ThemePreference =>
  THEMES[(THEMES.indexOf(current) + 1) % THEMES.length] ?? "system";
