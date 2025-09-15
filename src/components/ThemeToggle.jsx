import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../features/themeSlice";

export default function ThemeToggle() {
  const dispatch = useDispatch();
  const theme = useSelector((s) => s.theme.theme);
  const isDark = theme === "dark";

  return (
    <button
      aria-label="Toggle theme"
      onClick={() => dispatch(toggleTheme())}
      className={`flex items-center w-14 h-8 p-1 rounded-full transition-all ${
        isDark ? "bg-slate-700" : "bg-gray-200"
      }`}
    >
      <span
        className={`bg-white w-6 h-6 rounded-full shadow transform transition-transform ${
          isDark ? "translate-x-6" : "translate-x-0"
        }`}
      />
    </button>
  );
}
