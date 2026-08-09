import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getDay, student } from "../data/mockData";
import data from "../data/mockData.json";

const { day12 } = data;

function InteractiveButton({ to, onClick, children, variant = "primary", className = "", ...props }) {
  const base = "inline-flex items-center justify-center px-6 py-3.5 font-bold rounded-2xl transition-all duration-300 transform hover:scale-[1.03] active:scale-[0.97] shadow-lg hover:shadow-xl relative overflow-hidden";
  const variants = {
    primary: "bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-brand-500/30 hover:shadow-brand-500/50 hover:from-brand-600 hover:to-brand-800",
    secondary: "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-orange-500/30 hover:shadow-orange-500/50 hover:from-orange-600 hover:to-amber-600",
    success: "bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:from-emerald-600 hover:to-teal-700",
    outline: "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-pink-500/30 hover:shadow-pink-500/50 hover:from-pink-600 hover:to-rose-600",
    dark: "bg-gradient-to-r from-slate-800 to-slate-900 text-white shadow-slate-500/30 hover:shadow-slate-500/50 hover:from-slate-900 hover:to-black",
  };

  const Component = to ? Link : "button";
  const linkProps = to ? { to } : {};
  const clickProps = onClick ? { onClick } : {};

  return (
    <Component className={`${base} ${variants[variant]} ${className}`} {...linkProps} {...clickProps} {...props}>
      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700" />
      <span className="relative">{children}</span>
    </Component>
  );
}

export default function ChallengeDay() {
  const { day } = useParams();
  const dayNumber = Number.parseInt(day, 10);
  const dayData = dayNumber === 12 ? day12 : getDay(dayNumber);

  const [githubUrl, setGithubUrl] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [notes, setNotes] = useState("");
  const [reflection, setReflection] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!dayData) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center transition-colors duration-500">
        <div className="text-center px-4">
          <p className="text-ink-secondary mb-4">Day not found.</p>
          <Link to="/dashboard" className="text-brand-600 font-medium hover:text-brand-700 transition-colors">
            Back to dashboard
          </Link>
        </div>
      </div>
    );
  }

  const existingReflection = student.reflections.find((r) => r.day === dayNumber);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const prevDay = dayNumber > 1 ? dayNumber - 1 : null;
  const nextDay = dayNumber < 60 ? dayNumber + 1 : null;

  return (
    <div className="min-h-screen bg-surface transition-colors duration-500">
      <div className="px-5 py-8 sm:px-6">
        <div className="mx-auto max-w-2xl">
          <div className="flex items-center justify-between mb-6">
            <Link
              to="/dashboard"
              className="group flex items-center gap-1 text-sm text-ink-secondary hover:text-ink transition-colors duration-300"
            >
              <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Dashboard
            </Link>
            <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-gradient-to-r from-brand-100 to-brand-200 text-brand-800">
              Day {dayData.day} of 60
            </span>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-ink mb-3 leading-tight">{dayData.title}</h1>
            <p className="text-sm text-ink-secondary leading-relaxed">{dayData.description}</p>
          </div>

          <div className="bg-surface-raised border border-line rounded-3xl p-6 mb-5 shadow-sm hover:shadow-md hover:shadow-brand-500/10 transition-all duration-300">
            <h2 className="text-sm font-bold text-ink uppercase tracking-wider mb-4">What to build</h2>
            <p className="text-sm text-ink-secondary leading-relaxed mb-5">{dayData.task}</p>
            <div className="space-y-3">
              {dayData.deliverables.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-sm group">
                  <div className="w-5 h-5 rounded-full border-2 border-brand-400 flex items-center justify-center group-hover:border-brand-600 transition-colors duration-300">
                    <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 shadow-sm group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <span className="text-ink-secondary group-hover:text-ink transition-colors duration-300">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface-raised border border-line rounded-3xl p-6 mb-5 shadow-sm hover:shadow-md hover:shadow-brand-500/10 transition-all duration-300">
            <h2 className="text-sm font-bold text-ink uppercase tracking-wider mb-5">Submit your work</h2>
            {submitted ? (
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-5 text-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center text-2xl mx-auto mb-3 shadow-lg shadow-emerald-500/30">
                  ✓
                </div>
                <p className="text-sm font-bold text-emerald-800 mb-1">Submitted!</p>
                <p className="text-xs text-ink-secondary">Great work today. See you tomorrow.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-ink mb-2 uppercase tracking-wider">GitHub Repository</label>
                  <input
                    type="url"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    placeholder="https://github.com/username/repo"
                    className="w-full px-4 py-3 text-sm border border-line rounded-2xl bg-surface focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all duration-300 hover:border-brand-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-ink mb-2 uppercase tracking-wider">LinkedIn Post (optional)</label>
                  <input
                    type="url"
                    value={linkedinUrl}
                    onChange={(e) => setLinkedinUrl(e.target.value)}
                    placeholder="https://linkedin.com/posts/..."
                    className="w-full px-4 py-3 text-sm border border-line rounded-2xl bg-surface focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all duration-300 hover:border-brand-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-ink mb-2 uppercase tracking-wider">Build Notes</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="What did you build? Any blockers?"
                    rows={3}
                    className="w-full px-4 py-3 text-sm border border-line rounded-2xl bg-surface focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all duration-300 hover:border-brand-300 resize-none"
                  />
                </div>
                <InteractiveButton type="submit" variant="primary" className="w-full">
                  Submit Day {dayData.day}
                </InteractiveButton>
              </form>
            )}
          </div>

          <div className="bg-surface-raised border border-line rounded-3xl p-6 mb-5 shadow-sm hover:shadow-md hover:shadow-brand-500/10 transition-all duration-300">
            <h2 className="text-sm font-bold text-ink uppercase tracking-wider mb-4">One-minute reflection</h2>
            {existingReflection ? (
              <div className="bg-surface border border-line rounded-2xl p-4">
                <p className="text-sm text-ink-secondary italic leading-relaxed">
                  &ldquo;{existingReflection.text}&rdquo;
                </p>
                <p className="text-xs text-ink-muted mt-2">{existingReflection.date}</p>
              </div>
            ) : (
              <>
                <p className="text-xs text-ink-muted mb-3">What&apos;s one thing you learned today?</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={reflection}
                    onChange={(e) => setReflection(e.target.value)}
                    placeholder="e.g. CSS Grid is easier than I thought"
                    className="flex-1 px-4 py-3 text-sm border border-line rounded-2xl bg-surface focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all duration-300 hover:border-brand-300"
                  />
                  <InteractiveButton onClick={() => {
                    if (reflection.trim()) {
                      alert("Reflection saved!");
                      setReflection("");
                    }
                  }} variant="success">
                    Save
                  </InteractiveButton>
                </div>
              </>
            )}
          </div>

          <div className="flex items-center justify-between">
            <div>
              {prevDay ? (
                <Link
                  to={`/day/${prevDay}`}
                  className="group flex items-center gap-1 text-sm text-ink-secondary hover:text-ink transition-colors duration-300"
                >
                  <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                  Day {prevDay}
                </Link>
              ) : (
                <span className="text-sm text-ink-muted">First day</span>
              )}
            </div>
            <div>
              {nextDay ? (
                <Link
                  to={`/day/${nextDay}`}
                  className="group flex items-center gap-1 text-sm text-brand-600 hover:text-brand-700 font-semibold transition-colors duration-300"
                >
                  Day {nextDay}
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              ) : (
                <span className="text-sm text-ink-muted">Final day</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
