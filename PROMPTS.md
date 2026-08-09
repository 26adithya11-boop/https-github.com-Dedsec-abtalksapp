# ABTalks Project Prompts

This file documents all prompts used during the ABTalks 60-day challenge app hackathon project.

## Phase 1: Initial Build

**Prompt 1:**
> buidl these ina code and whatever i mentioned out of scope dont do build that Design and build the following three screens.
> 1. Landing Page (/)
> 2. Student Dashboard (/dashboard)
> 3. Challenge Day (/day/12)
> Along with your repository and live deployment URL, include a Route Map.
> What We're Looking For: mobile-first (390px), understandable to a student who has never heard of ABTalks, handle edge cases such as first day with no streak, a missed day, an empty profile, introduce at least one thoughtful idea that improves the student experience.
> Out of Scope: Authentication, real user accounts, production database, recruiter dashboard, admin panel, matching ABTalks' current tech stack.

## Phase 2: UI Enhancements

**Prompt 2:**
> nice work but i want it attractive and interactive buttons and also add toggle button for desktop site and set mobile viewport has primary and for desktop create a toggle switch to desktop sit add light theme with different light attractive background and dark theme for dark attractive background and colourful and nice interactive buttons

**Prompt 3:**
> for desktop viewport make it fill screen for desktop and for light theme use another colorful buttons

**Prompt 4:**
> also add hovering to make it attractive

**Prompt 5:**
> when the desktop toggle is turned on use a flexible wrapper with max width 1440px and width 100% centre it horizontally using margin 0 auto use rem,em,percentagesor viewport units use clamp()

**Prompt 6:**
> give me the link everytime i update

## Phase 3: Landing Page Polish

**Prompt 7:**
> Review the current landing page for "ABTalks" and improve its visual polish and professionalism — do not add any new features, sections, or functionality. Only refine what already exists.
> Specifically: Typography — establish a clear visual hierarchy, consistent font sizes/weights, improve line-height and letter-spacing. Spacing & layout — fix inconsistent margins/padding, align elements to a consistent grid/container width. Color & contrast — tighten the color palette, ensure text has sufficient contrast. Numbered step badges — make circular number badges consistent. Responsiveness — make fully responsive for mobile viewports (down to 375px), stack vertically, scale heading font sizes, ensure adequate tap-target sizing, prevent horizontal overflow. Header/nav bar — ensure logo and toggle controls are properly aligned and responsive. Do not introduce new content, buttons, images, or functionality — only clean up and restyle. Keep all existing text exactly as is.

## Phase 4: Boilerplate & Mock Data

**Prompt 8:**
> I am building an ABTalks 60-day challenge app for a hackathon. Inspect my current workspace files and project structure. Refactor and set up the missing boilerplate routes and mock data without deleting my existing work.
> Requirements: Ensure Next.js App Router (or React Router) is configured for mobile-first views (390px width target). Scaffold these exact three routes if they do not exist: / (Landing Page), /dashboard (Student Dashboard), /day/12 (Challenge Day 12 view). Create a mock data file src/data/mockData.json containing mock JSON for user streaks, challenge progress, and Day 12 task details. Ensure all routes import from mockData.json and render cleanly.

**Prompt 9:**
> can i also us gemini for updating does it make any issues

## Phase 5: Desktop/Mobile Text Differentiation

**Prompt 10:**
> The 'Enhance Prompt' button helps improve your prompt... pls make text in desktop viewport different than mobilevieport and attractive

**Prompt 11:**
> always check with me before proceeding

## Phase 6: Desktop Viewport & Settings

**Prompt 12:**
> i want the desktop page to fill the screen also

**Prompt 13:**
> add settings menu that should contain the toggle on off desktop viewport and add resolution theme also in settings

**Prompt 14:**
> the desktop viewport when turned off the screen doesnt change when i click mobile to tablet to desktop or anything it doesnt change fix those also make necessary hover and attractiveness to make it a professional website and also keep the mobile viewport primary

**Prompt 15:**
> hat pls fix it

## Phase 7: Contrast & Visibility Fixes

**Prompt 16:**
> change the dark theme text i went from following tutorials that whole paragraph is not visible

**Prompt 17:**
> i saw this and was like nice but i wanna make adjustments i want words to have more contrast it shoulc be clearer thts all the color chocies were good only the text is somewhta blurry

## Notes

- Mobile viewport (390px) is the primary layout
- Desktop viewport fills screen width when enabled
- Settings menu includes: desktop viewport toggle, light/dark theme toggle, resolution selector
- All settings persist via localStorage
- Color palette: light theme uses cyan/blue gradients; dark theme uses purple/fuchsia gradients
- Build passes with Vite + React + Tailwind CSS
- Routes: /, /dashboard, /day/12
