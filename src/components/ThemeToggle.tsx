import { nextTheme, type ThemePreference, themeLabels } from "../domain/theme";
import { useTheme } from "../useTheme";

const icons: Record<ThemePreference, React.ReactNode> = {
  // A screen: follow the operating system.
  system: (
    <>
      <rect
        x="1.5"
        y="2.5"
        width="13"
        height="9"
        rx="1.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path d="M5.5 14h5M8 11.5V14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </>
  ),
  light: (
    <>
      <circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M8 1v1.6M8 13.4V15M1 8h1.6M13.4 8H15M3 3l1.1 1.1M11.9 11.9 13 13M3 13l1.1-1.1M11.9 4.1 13 3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </>
  ),
  dark: (
    <path
      d="M13.5 9.6A5.8 5.8 0 0 1 6.4 2.5a5.8 5.8 0 1 0 7.1 7.1z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
  ),
};

/** One button that cycles System → Light → Dark. The icon shows the current choice. */
export const ThemeToggle = () => {
  const [theme, setTheme] = useTheme();
  const next = nextTheme(theme);
  const label = `Theme: ${themeLabels[theme]}. Switch to ${themeLabels[next]}.`;
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme(next)}
      aria-label={label}
      title={label}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true">
        {icons[theme]}
      </svg>
    </button>
  );
};
