"use client";
import {useTheme} from "./ThemeProvider";
import {useState, useEffect} from "react";

export default function ThemeToggle() {
  const {theme, toggle} = useTheme();
  const [mounted, setMounted] = useState(false);

  // avoid hydration mismatch for initial icon
  useEffect(() => {
    setMounted(true);
  }, []);
  const isLight = theme === "light";
  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={toggle}
      className="ui-btn outline !px-2.5 !py-2 relative"
    >
      <span className="flex items-center gap-1 font-medium text-xs min-w-14 justify-center">
        {mounted && (
          <>
            <span className="inline-block w-4 h-4 relative">
              <span
                className={`absolute inset-0 transition-opacity ${
                  isLight ? "opacity-100" : "opacity-0"
                }`}
              >
                ☀️
              </span>
              <span
                className={`absolute inset-0 transition-opacity ${
                  !isLight ? "opacity-100" : "opacity-0"
                }`}
              >
                🌙
              </span>
            </span>
            {isLight ? "Light" : "Dark"}
          </>
        )}
        {!mounted && "..."}
      </span>
    </button>
  );
}
