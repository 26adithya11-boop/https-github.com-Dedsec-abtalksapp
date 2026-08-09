import { createContext, useContext, useState, useEffect } from "react";

const ViewportContext = createContext();

export function ViewportProvider({ children }) {
  const [isDesktop, setIsDesktop] = useState(() => {
    const saved = localStorage.getItem("viewport");
    return saved ? saved === "desktop" : false;
  });
  const [resolution, setResolution] = useState(() => {
    return localStorage.getItem("resolution") || "390px";
  });

  useEffect(() => {
    localStorage.setItem("viewport", isDesktop ? "desktop" : "mobile");
  }, [isDesktop]);

  useEffect(() => {
    localStorage.setItem("resolution", resolution);
  }, [resolution]);

  const toggle = () => setIsDesktop((v) => !v);

  const wrapperStyle = {
    width: "100%",
    maxWidth: isDesktop ? resolution : "390px",
    marginInline: "auto",
    minHeight: "100vh",
    transition: "max-width 0.4s ease",
  };

  return (
    <ViewportContext.Provider value={{ isDesktop, toggle, resolution, setResolution }}>
      <div className="min-h-screen bg-surface text-ink antialiased" style={wrapperStyle}>
        {children}
      </div>
    </ViewportContext.Provider>
  );
}

export function useViewport() {
  const ctx = useContext(ViewportContext);
  if (!ctx) throw new Error("useViewport must be used within ViewportProvider");
  return ctx;
}
