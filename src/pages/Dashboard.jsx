import { Link } from "react-router-dom";
import data from "../data/mockData.json";
import { student, challengeDays } from "../data/mockData";

const { challengeProgress, day12 } = data;

function getStreakMessage(streak, missedDays) {
  if (streak === 0) return "Start your journey today.";
  if (missedDays > 0) return `You missed ${missedDays} day${missedDays > 1 ? "s" : ""}. Jump back in.`;
  if (streak >= 30) return "You're unstoppable.";
  if (streak >= 7) return "Momentum is building.";
  return "Keep the streak alive.";
}

function getTodayTask() {
  return challengeDays.find((d) => d.day === student.currentDay);
}

export default function Dashboard() {
  const today = getTodayTask();
  const progressPercent = challengeProgress.progressPercent;

  return (
    <div className="min-h-screen bg-surface transition-colors duration-500">
      <div className="px-5 py-8 sm:px-6">
        <div className="mx-auto max-w-2xl">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-brand-500/30">
                  {student.name.charAt(0)}
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-gradient-to-r from-orange-400 to-pink-500 border-2 border-white shadow-sm" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-ink">Hello, {student.name}</h1>
                <p className="text-xs text-ink-muted">{getStreakMessage(student.streak, student.missedDays)}</p>
              </div>
            </div>
          </div>

          <div className="bg-surface-raised border border-line rounded-3xl p-6 mb-5 shadow-sm hover:shadow-md hover:shadow-brand-500/10 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">🔥</span>
                <div>
                  <p className="text-3xl font-bold text-ink">
                    {student.streak}
                    <span className="text-base font-medium text-ink-secondary ml-1">
                      day{student.streak !== 1 ? "s" : ""}
                    </span>
                  </p>
                  <p className="text-xs text-ink-muted">Current streak</p>
                </div>
              </div>
              {student.missedDays > 0 && (
                <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-gradient-to-r from-orange-100 to-pink-100 text-orange-700 border border-orange-200">
                  {student.missedDays} missed
                </span>
              )}
            </div>
            <div className="w-full bg-line rounded-full h-3 mb-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-brand-500 to-brand-700 h-3 rounded-full transition-all duration-1000 ease-out shadow-sm shadow-brand-500/30"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-xs text-ink-secondary text-right font-medium">
              {student.completedDays} / {student.totalDays} days completed
            </p>
          </div>

          <div className="bg-surface-raised border border-line rounded-3xl p-6 mb-5 shadow-sm hover:shadow-md hover:shadow-brand-500/10 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-ink uppercase tracking-wider">Today&apos;s Task</h2>
              <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-gradient-to-r from-brand-100 to-brand-200 text-brand-800 border border-brand-200">
                Day {today?.day}
              </span>
            </div>
            <h3 className="font-bold text-ink mb-2 text-lg">{today?.title}</h3>
            <p className="text-sm text-ink-secondary mb-5 leading-relaxed">{today?.description}</p>
            <Link
              to={`/day/${today?.day}`}
              className="group relative inline-flex items-center justify-center w-full px-6 py-3.5 bg-gradient-to-r from-brand-500 to-brand-700 text-white font-bold rounded-2xl hover:from-brand-600 hover:to-brand-800 active:scale-[0.98] transition-all duration-300 shadow-lg shadow-brand-500/30 hover:shadow-xl hover:shadow-brand-500/50 hover:-translate-y-0.5 overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="relative flex items-center gap-2">
                Continue building
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </Link>
          </div>

          <div className="mb-5">
            <h2 className="text-sm font-bold text-ink uppercase tracking-wider mb-4">Achievements</h2>
            <div className="grid grid-cols-2 gap-3">
              {student.achievements.map((ach) => (
                <div
                  key={ach.id}
                  className={`border rounded-2xl p-4 flex items-center gap-3 transition-all duration-300 hover:scale-[1.02] ${
                    ach.unlocked
                      ? "bg-surface-raised border-line hover:border-brand-300 hover:shadow-md hover:shadow-brand-500/10"
                      : "bg-surface-raised border-line opacity-50"
                  }`}
                >
                  <span className="text-2xl">{ach.icon}</span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{ach.title}</p>
                    <p className="text-xs text-ink-muted">{ach.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold text-ink uppercase tracking-wider mb-4">Recent Reflections</h2>
            {student.reflections.length === 0 ? (
              <div className="bg-surface-raised border border-line rounded-2xl p-6 text-center">
                <p className="text-sm text-ink-muted">No reflections yet. Complete your first day to start journaling.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {student.reflections.slice(-3).reverse().map((ref, idx) => (
                  <div
                    key={idx}
                    className="bg-surface-raised border border-line rounded-2xl p-5 hover:border-brand-300 hover:shadow-md hover:shadow-brand-500/10 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-gradient-to-r from-brand-100 to-brand-200 text-brand-800">
                        Day {ref.day}
                      </span>
                      <span className="text-xs text-ink-muted">{ref.date}</span>
                    </div>
                    <p className="text-sm text-ink-secondary leading-relaxed">{ref.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
