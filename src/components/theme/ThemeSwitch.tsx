"use client";

import { useTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
};

export function ThemeSwitch({ className }: Props) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggleTheme}
      className={cn(
        "relative inline-flex h-9 w-[4.25rem] shrink-0 items-center rounded-full border border-border bg-surface-2 px-1 transition-colors duration-300 ease-expo",
        className,
      )}
    >
      <span
        className={cn(
          "absolute inset-y-0 left-0 flex w-1/2 items-center justify-center text-[10px] font-medium uppercase tracking-wide text-muted transition-opacity duration-300",
          isDark ? "opacity-0" : "opacity-100",
        )}
      >
        Light
      </span>
      <span
        className={cn(
          "absolute inset-y-0 right-0 flex w-1/2 items-center justify-center text-[10px] font-medium uppercase tracking-wide text-muted transition-opacity duration-300",
          isDark ? "opacity-100" : "opacity-0",
        )}
      >
        Dark
      </span>
      <span
        className={cn(
          "relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-signal text-bg shadow-sm transition-transform duration-300 ease-expo",
          isDark ? "translate-x-[1.85rem]" : "translate-x-0",
        )}
      >
        {isDark ? (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
            <path d="M21 14.3A8.5 8.5 0 0 1 9.7 3 7 7 0 1 0 21 14.3Z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
            <path d="M12 4.5a1 1 0 0 1 1 1V7a1 1 0 1 1-2 0V5.5a1 1 0 0 1 1-1Zm0 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm7.5-4.5a1 1 0 0 1-1 1H17a1 1 0 1 1 0-2h1.5a1 1 0 0 1 1 1ZM7 12a1 1 0 0 1-1 1H4.5a1 1 0 1 1 0-2H6a1 1 0 0 1 1 1Zm9.6 5.1a1 1 0 0 1 0 1.4l-1.06 1.06a1 1 0 1 1-1.42-1.42l1.06-1.06a1 1 0 0 1 1.42 0ZM9.88 6.46a1 1 0 0 1 0 1.42L8.82 8.94A1 1 0 0 1 7.4 7.52l1.06-1.06a1 1 0 0 1 1.42 0Zm8.66-1.06a1 1 0 0 1 0 1.42l-1.06 1.06a1 1 0 1 1-1.42-1.42l1.06-1.06a1 1 0 0 1 1.42 0ZM9.88 15.54a1 1 0 0 1 0 1.42l-1.06 1.06A1 1 0 1 1 7.4 16.6l1.06-1.06a1 1 0 0 1 1.42 0ZM12 17a1 1 0 0 1 1 1v1.5a1 1 0 1 1-2 0V18a1 1 0 0 1 1-1Z" />
          </svg>
        )}
      </span>
    </button>
  );
}
