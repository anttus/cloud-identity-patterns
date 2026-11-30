// Applies a saved light/dark choice before the app renders, so the page doesn't flash
// in the wrong theme. A separate file because the CSP blocks inline scripts.
// Keep the key and values in sync with src/domain/theme.ts.
try {
  var theme = window.localStorage.getItem("cip.theme");
  if (theme === "light" || theme === "dark") {
    document.documentElement.setAttribute("data-theme", theme);
  }
} catch (_) {
  // Storage blocked: follow the system theme.
}
