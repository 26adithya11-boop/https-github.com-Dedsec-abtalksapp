import { useState, useRef, useEffect } from "react";
import { useTheme } from "../contexts/ThemeContext";
import { useViewport } from "../contexts/ViewportContext";

const RESOLUTIONS = [
  { label: "Mobile 390px", value: "390px" },
  { label: "Tablet 768px", value: "768px" },
  { label: "Laptop 1024px", value: "1024px" },
  { label: "Desktop 1440px", value: "1440px" },
  { label: "Full width", value: "100%" },
];

export default function Settings() {
  const { theme, toggle: toggleTheme } = useTheme();
  const { isDesktop, toggle: toggleViewport, resolution, setResolution } = useViewport();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-10 h-10 rounded-xl bg-surface border border-line flex items-center justify-center text-ink-secondary hover:text-brand-600 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-500/20 hover:rotate-90 transition-all duration-300"
        title="Settings"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-80 bg-white border border-line rounded-3xl shadow-2xl shadow-brand-500/10 p-5 z-50 animate-in">
          <h3 className="text-base font-bold text-ink mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-700" />
            Settings
          </h3>

          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-sm font-medium text-ink block">Desktop viewport</span>
                <span className="text-xs text-ink-muted">{isDesktop ? "Wide layout enabled" : "Mobile layout active"}</span>
              </div>
              <button
                onClick={toggleViewport}
                className="relative w-12 h-7 rounded-full bg-line transition-colors duration-300 hover:shadow-md"
              >
                <div
                  className={`absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-white shadow-md transition-all duration-300 ${
                    isDesktop ? "translate-x-5 bg-gradient-to-r from-brand-500 to-brand-700" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            <div className="h-px bg-line" />

            <div className="flex items-center justify-between">
              <div>
                <span className="text-sm font-medium text-ink block">Dark theme</span>
                <span className="text-xs text-ink-muted">{theme === "dark" ? "Dark mode on" : "Light mode on"}</span>
              </div>
              <button
                onClick={toggleTheme}
                className="relative w-12 h-7 rounded-full bg-line transition-colors duration-300 hover:shadow-md"
              >
                <div
                  className={`absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-white shadow-md transition-all duration-300 ${
                    theme === "dark" ? "translate-x-5 bg-gradient-to-r from-brand-500 to-brand-700" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            <div className="h-px bg-line" />

            <div>
              <span className="text-sm font-medium text-ink block mb-3">Resolution</span>
              <div className="grid grid-cols-2 gap-2">
                {RESOLUTIONS.map((res) => (
                  <button
                    key={res.value}
                    onClick={() => setResolution(res.value)}
                    className={`text-xs font-semibold px-3 py-2.5 rounded-xl border transition-all duration-300 ${
                      resolution === res.value
                        ? "bg-gradient-to-r from-brand-500 to-brand-700 text-white border-brand-600 shadow-lg shadow-brand-500/30"
                        : "bg-surface border-line text-ink-secondary hover:border-brand-300 hover:text-ink hover:shadow-md"
                    }`}
                  >
                    {res.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
