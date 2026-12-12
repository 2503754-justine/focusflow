<!-- jcortez3 -->
# FocusFlow – AI Task & Schedule Planner

**Category:** AI and Smart Productivity

FocusFlow helps students and professionals turn big goals into small, scheduled, trackable tasks.
Users describe a goal, the AI breaks it into actionable subtasks, and the smart scheduler ranks
everything by priority and deadline to build a realistic daily plan.

**Tech stack (Part 2 requirements only):** ReactJS · Next.js · Firebase (Firestore + Authentication) · Vercel

## Features

| # | Feature | Description |
|---|---------|-------------|
| 1 | Task Manager (CRUD) | Add, view, edit, delete tasks stored in Firestore with title, description, priority, status, due date and time estimate. Search, filter and sort. |
| 2 | AI Task Breakdown | Type a goal; Google Gemini (free tier) suggests 4–7 subtasks with priority and time estimates. Edit and add them in one click. Falls back to built-in smart templates if no API key is set or the API fails. |
| 3 | Smart Daily Plan & Dashboard | Scores tasks by priority + deadline urgency, fits them into your available hours, and shows stats (completed, overdue, due today, progress %). |
| + | Accounts | Email/password and Google sign-in; each user only sees their own data (enforced by Firestore rules). |

Validation: required fields, length limits, no past due dates, estimate range 5–600 min, valid email/password.
Error handling: friendly auth messages, database error toasts, AI API timeout + fallback.

## Project structure

```
app/
  layout.js            Root layout (providers)
  page.js              Auth gate -> Login or App
  globals.css          Responsive styles (desktop + mobile)
  api/suggest/route.js Server route calling Gemini (API key never reaches the browser)
components/            React UI components
lib/
  firebase.js          Firebase initialisation from environment variables
  tasks.js             Firestore CRUD
  validation.js        Input validation
  schedule.js          Smart scoring / daily plan / stats
  planner.js           Offline fallback planner + AI output sanitising
firestore.rules        Firestore security rules
```

## Setup

### 1. Firebase
1. Go to https://console.firebase.google.com → **Add project** (Google Analytics optional).
2. **Build → Firestore Database → Create database** → production mode → choose a location.
3. **Firestore → Rules** → paste the contents of `firestore.rules` → **Publish**.
4. **Build → Authentication → Get started** → enable **Email/Password** and **Google**.
5. **Project settings (gear) → General → Your apps → Web (`</>`)** → register app → copy the `firebaseConfig` values.

### 2. (Optional) Gemini API key
Get a free key at https://aistudio.google.com/app/apikey. Without it the planner still works using smart templates.

### 3. Run locally
```bash
cp .env.local.example .env.local   # then fill in the values
npm install
npm run dev                        # http://localhost:3000
```

### 4. Deploy to Vercel
1. Push this folder to a GitHub repository (`.env.local` is git-ignored – never commit it).
2. Go to https://vercel.com → sign in with GitHub → **Add New → Project** → import the repo.
3. Under **Environment Variables**, add every variable from `.env.local`.
4. Click **Deploy**. Copy the `https://<project>.vercel.app` link.
5. In Firebase **Authentication → Settings → Authorized domains**, add your `<project>.vercel.app` domain.

## Security notes
- Firebase web config values (`NEXT_PUBLIC_*`) are public identifiers by design; data is protected by Firestore rules and Authentication.
- `GEMINI_API_KEY` has no `NEXT_PUBLIC_` prefix, so it stays on the server (API route) and is never shipped to the browser.
