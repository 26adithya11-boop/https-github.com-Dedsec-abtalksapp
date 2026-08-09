export const student = {
  name: "Alex",
  avatarUrl: "",
  streak: 11,
  totalDays: 60,
  completedDays: 11,
  currentDay: 12,
  startDate: "2026-06-01",
  lastActiveDate: "2026-08-07",
  missedDays: 2,
  achievements: [
    { id: "first_step", title: "First Step", icon: "👣", unlocked: true, description: "Completed Day 1" },
    { id: "week_warrior", title: "Week Warrior", icon: "🔥", unlocked: true, description: "7 day streak" },
    { id: "halfway", title: "Halfway Hero", icon: "🏆", unlocked: false, description: "Reach Day 30" },
    { id: "reflector", title: "Deep Reflector", icon: "💭", unlocked: false, description: "Write 7 reflections" },
  ],
  reflections: [
    { day: 1, text: "Learned that shipping beats perfect. Built a simple todo app.", date: "2026-06-01" },
    { day: 5, text: "API integration felt scary but doing it live helped.", date: "2026-06-05" },
    { day: 11, text: "Deploying to Vercel was way easier than expected.", date: "2026-08-07" },
  ],
};

export const challengeDays = Array.from({ length: 60 }, (_, i) => {
  const day = i + 1;
  const themes = [
    "Hello World", "Variables & Types", "Functions", "Loops", "Conditionals",
    "Arrays", "Objects", "DOM Basics", "Events", "Local Storage",
    "Fetch API", "Build a Form", "CSS Grid", "Flexbox Deep Dive", "Animations",
    "Async / Await", "Error Handling", "Promises", "Modules", "Git Basics",
    "Deploy 101", "Testing Mindset", "Accessibility", "SEO Basics", "Performance",
    "Design Systems", "Color Theory", "Typography", "Responsive Design", "Mobile First",
    "State Management", "Routing", "Authentication", "API Design", "WebSockets",
    "PWA Basics", "Service Workers", "Caching Strategies", "Security Headers", "CORS Deep Dive",
    "CI/CD", "Monitoring", "Logging", "Analytics", "A/B Testing",
    "User Research", "Wireframing", "Prototyping", "User Testing", "Feedback Loops",
    "Documentation", "Open Source", "Portfolio", "Networking", "Career Growth",
    "Public Speaking", "Writing", "Mentoring", "Reflection", "Final Project"
  ];
  return {
    day,
    title: `Day ${day}: ${themes[i] || "Final Project"}`,
    description: `Today's focus is on ${themes[i]?.toLowerCase() || "wrapping up"}. Build something small but complete.`,
    task: `Create a working prototype that demonstrates ${themes[i]?.toLowerCase() || "your learning"}.`,
    deliverables: ["Code repository", "Live deployment", "1-sentence reflection"],
    completed: day <= student.completedDays,
  };
});

export const getDay = (dayNumber) => challengeDays.find((d) => d.day === dayNumber);
