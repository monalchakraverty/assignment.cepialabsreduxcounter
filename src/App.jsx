import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import ThemeToggle from "./components/ThemeToggle";
import Counter from "./components/Counter";

export default function App() {
  const theme = useSelector((state) => state.theme.theme);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
      {}
      <div className="flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-md bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-2xl shadow-2xl p-8">
          {}
          <header className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-extrabold tracking-tight">
              Redux Counter
            </h1>
            <ThemeToggle />
          </header>

          {}
          <main>
            <Counter />
          </main>
        </div>
      </div>

      {}
      <footer className="w-full py-4 text-center text-sm bg-gray-200 dark:bg-gray-800 text-slate-700 dark:text-slate-300 shadow-inner">
        &copy; {new Date().getFullYear()} Monal Chakraverty.
      </footer>
    </div>
  );
}
