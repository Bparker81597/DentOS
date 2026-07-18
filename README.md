# PTL DentOS

PTL DentOS is a polished front-end prototype for a dental practice operating system from Parker Tech Labs. It includes the supplied design direction across five product screens:

- Login and welcome screen
- Executive dashboard
- Patient directory
- Patient profile and clinical workspace
- Interactive digital dental chart / odontogram
- DentOS Copilot workflow support
- InsightHub analytics
- Presentation demo journey

The app is built with Vite and React, uses a Pages-safe `/DentOS/` base path, and includes a GitHub Actions workflow for GitHub Pages deployment.

## Current Prototype Features

- DentOS Copilot branding with "Powered by Nova Intelligence" support labels
- AI-assisted observation cards with provenance, confidence context, review states, and clinician controls
- Sarah Johnson demo patient story across dashboard, directory, profile, timeline, and chart
- Patient timeline with clinical, imaging, treatment, communication, and insurance filters
- Selected-tooth viewer for tooth #30 with careful clinical language
- Interactive-style tooth visualization placeholder with rotate, zoom, view-mode, and overlay controls
- Clinician View and Patient View explanations with editable take-home summary flow
- Live dashboard metrics with timestamps and current-status labels
- Actionable daily brief, RecallFlow, ClaimAssist, and InsightHub workflow links
- Presentation Demo controls, also available with `?demo=true`
- DentOS Academy with role-based tutorials, dental fundamentals, treatment education, and completion badges
- First-time onboarding, role selection, contextual learning, and page-level guided tours
- Refined role-personalized onboarding with dynamic guided-tour tooltip placement, completion states, and optional Dental Context
- DentOS Practice Coach with role-specific proactive recommendations, source explanations, workflow controls, and Connected Record View

## Local Development

```bash
npm install
npm run dev
```

Open:

```text
http://127.0.0.1:5173/DentOS/
```

Presentation mode:

```text
http://127.0.0.1:5173/DentOS/?demo=true
```

## Learning System

Tutorial, role, lesson, dental term, treatment, help, and badge content is centralized in `learningData` inside `src/main.jsx`.

Practice Coach recommendation, rule, assignment, and connected-record mock data is centralized in `practiceCoachData` inside `src/main.jsx`. The prototype uses deterministic, transparent rules for demo recommendations rather than simulating autonomous clinical reasoning.

Tutorial state uses browser `localStorage`:

- `dentos-onboarding-complete`
- `dentos-role`
- `dentos-tutorial-completions`

To add lessons or roles, extend the relevant arrays and maps in `learningData`:

- `roles`, `primaryRoles`, `moreRoles`, `roleIcons`, and `rolePreview` control onboarding.
- `roleCopy`, `roleActions`, and `learningPaths` control personalization.
- `tutorials`, `completion`, and `dentalContext` control guided-tour content.

To attach a tutorial step to UI, add a stable `data-tour="..."` attribute to the target component and reference it in `learningData.tutorials`.

## Production Build

```bash
npm run build
npm run preview
```

## GitHub Pages

This repo includes a GitHub Actions workflow in `.github/workflows/pages.yml`. After the code is pushed to `main`, enable GitHub Pages with **GitHub Actions** as the source if GitHub does not enable it automatically.

Expected deployed URL after Pages finishes:

```text
https://bparker81597.github.io/DentOS/
```
