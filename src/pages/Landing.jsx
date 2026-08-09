import { Link } from "react-router-dom";

function InteractiveButton({ to, children, variant = "primary", className = "", ...props }) {
  const base = "inline-flex items-center justify-center px-6 py-3 font-semibold rounded-2xl transition-all duration-300 transform hover:scale-[1.03] active:scale-[0.97] shadow-lg hover:shadow-xl relative overflow-hidden";
  const variants = {
    primary: "bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-brand-500/30 hover:shadow-brand-500/50 hover:from-brand-600 hover:to-brand-800",
    secondary: "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-orange-500/30 hover:shadow-orange-500/50 hover:from-orange-600 hover:to-amber-600",
    success: "bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:from-emerald-600 hover:to-teal-700",
    outline: "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-pink-500/30 hover:shadow-pink-500/50 hover:from-pink-600 hover:to-rose-600",
    dark: "bg-gradient-to-r from-slate-800 to-slate-900 text-white shadow-slate-500/30 hover:shadow-slate-500/50 hover:from-slate-900 hover:to-black",
  };

  const Component = to ? Link : "button";
  const linkProps = to ? { to } : {};

  return (
    <Component className={`${base} ${variants[variant]} ${className}`} {...linkProps} {...props}>
      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700" />
      <span className="relative">{children}</span>
    </Component>
  );
}

function FeatureCard({ step, title, desc }) {
  return (
    <div className="flex gap-4 group">
      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-brand-500/30 group-hover:shadow-brand-500/50 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
        {step}
      </div>
      <div className="flex-1 pt-1">
        <h3 className="font-semibold text-ink mb-1 group-hover:text-brand-700 group-hover:translate-x-1 transition-all duration-300">{title}</h3>
        <p className="text-sm text-ink-secondary leading-relaxed group-hover:text-ink-secondary/80 transition-colors duration-300">{desc}</p>
      </div>
    </div>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-surface transition-colors duration-500 overflow-x-hidden">
      <header className="px-5 pt-10 pb-10 relative overflow-hidden sm:px-6">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50 via-transparent to-transparent opacity-80 pointer-events-none" />
        <div className="mx-auto max-w-2xl relative">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center font-bold text-xl mb-6 shadow-2xl shadow-brand-500/30">
            AB
          </div>
          <h1 className="text-3xl font-bold text-ink tracking-tight mb-4 leading-tight sm:text-4xl">
            Build something real.
            <br />
            <span className="bg-gradient-to-r from-brand-600 to-brand-800 bg-clip-text text-transparent">
              Every day for 60 days.
            </span>
          </h1>
          <p className="text-base text-ink-secondary leading-relaxed max-w-lg">
            ABTalks is a guided challenge that turns curiosity into craft. You'll
            build, ship, and reflect on a new project every single day.
          </p>
        </div>
      </header>

      <section className="px-5 py-10 bg-surface-raised relative sm:px-6">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-50/50 to-transparent pointer-events-none" />
        <div className="mx-auto max-w-2xl relative">
          <div className="flex items-center gap-2 mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-700 bg-brand-100 px-3 py-1.5 rounded-full">
              How it works
            </span>
          </div>
          <div className="space-y-8">
            <div className="flex gap-4 group">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-brand-500/30 group-hover:shadow-brand-500/50 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                1
              </div>
              <div className="flex-1 pt-1">
                <h3 className="font-semibold text-ink mb-1 group-hover:text-brand-700 group-hover:translate-x-1 transition-all duration-300">Pick up where you are</h3>
                <p className="text-sm text-ink-secondary leading-relaxed group-hover:text-ink-secondary/80 transition-colors duration-300">No prior experience needed. Start with HTML, CSS, and JavaScript. Each day builds on the last.</p>
              </div>
            </div>
            <div className="flex gap-4 group">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-brand-500/30 group-hover:shadow-brand-500/50 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                2
              </div>
              <div className="flex-1 pt-1">
                <h3 className="font-semibold text-ink mb-1 group-hover:text-brand-700 group-hover:translate-x-1 transition-all duration-300">Build the daily task</h3>
                <p className="text-sm text-ink-secondary leading-relaxed group-hover:text-ink-secondary/80 transition-colors duration-300">Get a clear brief, build a working prototype, and ship it. No endless tutorials.</p>
              </div>
            </div>
            <div className="flex gap-4 group">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-brand-500/30 group-hover:shadow-brand-500/50 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                3
              </div>
              <div className="flex-1 pt-1">
                <h3 className="font-semibold text-ink mb-1 group-hover:text-brand-700 group-hover:translate-x-1 transition-all duration-300">Reflect and repeat</h3>
                <p className="text-sm text-ink-secondary leading-relaxed group-hover:text-ink-secondary/80 transition-colors duration-300">Write one sentence about what you learned. That's it. Consistency compounds.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-10 sm:px-6">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-2xl font-bold text-ink mb-6 tracking-tight">What you&apos;ll build</h2>
          <div className="grid grid-cols-1 gap-3">
            {[
              "Personal portfolio from scratch",
              "Weather app with real API data",
              "Task manager with local storage",
              "Multi-page site with routing",
              "Authentication flow",
              "And 55 more hands-on projects",
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 p-3 rounded-2xl bg-surface-raised border border-line hover:border-brand-300 hover:shadow-lg hover:shadow-brand-500/20 hover:-translate-y-0.5 transition-all duration-300 group"
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center shadow-md shadow-brand-500/20 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-sm text-ink-secondary group-hover:text-ink group-hover:font-medium transition-all duration-300">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-10 bg-surface-raised relative sm:px-6">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-50/50 to-transparent pointer-events-none" />
        <div className="mx-auto max-w-2xl relative">
          <div className="bg-surface-raised border border-line rounded-3xl p-6 shadow-xl sm:p-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex -space-x-3">
                {["from-brand-400 to-brand-600", "from-brand-500 to-brand-700", "from-brand-600 to-brand-800", "from-brand-700 to-brand-900"].map((c, i) => (
                  <div key={i} className={`w-10 h-10 rounded-full bg-gradient-to-br ${c} border-2 border-white shadow-md flex items-center justify-center text-white text-sm font-bold`}>
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
            </div>
            <p className="text-sm text-ink-secondary mb-2 italic leading-relaxed">
              "I went from following tutorials to building my own products in 3 weeks."
            </p>
            <p className="text-sm font-semibold text-ink">— Priya, Day 18</p>
            <p className="text-xs text-ink-muted mt-1">2,400+ students joined this month</p>
          </div>
        </div>
      </section>

      <section className="px-5 py-10 sm:px-6">
        <div className="mx-auto max-w-2xl">
          <div className="relative bg-gradient-to-br from-brand-500 via-brand-600 to-brand-800 rounded-3xl p-8 text-white text-center shadow-2xl shadow-brand-500/30 overflow-hidden sm:p-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_50%)]" />
            <div className="relative">
              <h2 className="text-2xl font-bold mb-3 tracking-tight sm:text-3xl">Ready to start Day 1?</h2>
              <p className="text-brand-100 text-sm mb-6 leading-relaxed max-w-sm mx-auto">
                No credit card. No lock-in. Just you and 60 days of focused building.
              </p>
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center w-full px-8 py-4 bg-white text-brand-700 font-bold rounded-2xl hover:bg-brand-50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-xl"
              >
                Start the challenge →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-5 py-8 border-t border-line sm:px-6">
        <div className="mx-auto max-w-2xl flex items-center justify-between text-xs text-ink-muted">
          <span>ABTalks 2026</span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-700" />
            Built with purpose
          </span>
        </div>
      </footer>
    </div>
  );
}
