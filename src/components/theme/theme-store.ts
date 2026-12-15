export type Theme = "dark" | "light";

const STORAGE_KEY = "beyond-theme";

let theme: Theme = "dark";
const listeners = new Set<() => void>();

function readStoredTheme(): Theme {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    /* ignore */
  }
  return "dark";
}

if (typeof window !== "undefined") {
  theme = readStoredTheme();
}

export function getTheme() {
  return theme;
}

export function getServerTheme(): Theme {
  return "dark";
}

export function subscribeTheme(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setTheme(next: Theme) {
  theme = next;
  document.documentElement.setAttribute("data-theme", next);
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* ignore */
  }
  listeners.forEach((listener) => listener());
}

export function toggleTheme() {
  setTheme(theme === "dark" ? "light" : "dark");
}
