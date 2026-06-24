# VibeGuru — Complete Build & Submission Guide

> **Your AI Chief of Staff for the Last-Minute Life Saver**

VibeGuru transforms messy deadlines into actionable plans using Google Gemini, Firebase Auth, and Firestore.

---

## Problem Statement

**The Last-Minute Life Saver** — Students and professionals miss deadlines because reminder apps are passive. VibeGuru proactively plans, prioritizes, schedules, and gives ready-to-use headstarts.

---

## What Users Can Do (End-to-End Flow)

```
┌─────────────────────────────────────────────────────────────────┐
│  1. LAND → User visits VibeGuru landing page                    │
│  2. SIGN IN → Google login via Firebase Auth (optional but saves)│
│  3. INPUT → User answers 4 questions:                           │
│       • What is the task?                                       │
│       • When is the deadline?                                     │
│       • How much time daily?                                      │
│       • Biggest blocker?                                          │
│  4. PLAN → Gemini runs 4-step agent workflow:                   │
│       Decompose → Prioritize → Schedule → Headstart             │
│  5. ACT → User copies outline/draft and starts working          │
│  6. REPLAN → If stuck/skipped, AI adjusts remaining schedule    │
│  7. CHAT → Ask "I only have 30 min today — what first?"         │
│  8. SAVE → Plans stored in Firestore (when signed in)           │
└─────────────────────────────────────────────────────────────────┘
```

---

## Step-by-Step Build Guide (Jun 23–29 · 2 hrs/day)

### Day 1 — Brain + API (Today)

| Step | Action | Status |
|------|--------|--------|
| 1.1 | System prompt in `src/lib/prompts.ts` (4-step VibeGuru workflow) | Done |
| 1.2 | Gemini integration in `src/lib/gemini.ts` | Done |
| 1.3 | Test prompt: *"Marketing presentation Friday, meetings all week"* | **You do this** |
| 1.4 | Refine prompt until output has Schedule + Headstart | **You do this** |

### Day 2 — Firebase Setup

| Step | Action |
|------|--------|
| 2.1 | Go to [Firebase Console](https://console.firebase.google.com/) → Create project **VibeGuru** |
| 2.2 | Enable **Authentication** → Sign-in method → **Google** |
| 2.3 | Enable **Firestore Database** → Start in production mode |
| 2.4 | Deploy rules: `firebase deploy --only firestore:rules` (or paste from `firestore.rules`) |
| 2.5 | Project Settings → Web app → Copy config to `.env.local` |
| 2.6 | Create Firestore composite index when prompted (userId + createdAt) |

### Day 3 — Gemini API Key

| Step | Action |
|------|--------|
| 3.1 | [Google AI Studio](https://aistudio.google.com/) → Get API Key |
| 3.2 | Add `GEMINI_API_KEY=...` to `.env.local` |
| 3.3 | Run `npm run dev` → test at `http://localhost:3000/dashboard` |

### Day 4 — Polish & Test

| Step | Action |
|------|--------|
| 4.1 | Test 5 scenarios (presentation, assignment, bill payment, interview, 1hr/day) |
| 4.2 | Verify Google sign-in saves plans to Firestore |
| 4.3 | Test Replan + Chat features |

### Day 5 — Deploy (Submission Requirement)

**Option A — Firebase Hosting (recommended for full app):**

```bash
npm install -g firebase-tools
firebase login
firebase init hosting   # select existing project, public dir: out (or use Vercel)
npm run build
firebase deploy
```

**Option B — Google AI Studio (for hackathon deploy link):**

1. Open [Google AI Studio](https://aistudio.google.com/)
2. Create app with same system instruction from `src/lib/prompts.ts`
3. Deploy → get public share link
4. Submit this link + your GitHub repo (full Next.js app shows technical depth)

Docs: https://ai.google.dev/gemini-api/docs/aistudio-deploying

### Day 6 — GitHub + Google Doc

| Deliverable | Content |
|-------------|---------|
| **GitHub** | Push this repo, ensure README is complete |
| **Google Doc** (public link) | Problem selected, solution overview, features, tech stack, Google technologies |

### Day 7 — Submit

- Deployed app link (live through evaluation)
- GitHub repo link
- Google Doc link

---

## Local Setup

```bash
cd VibeGuru
cp .env.example .env.local
# Fill in Firebase + Gemini keys

npm install
npm run dev
```

Open http://localhost:3000

### Environment Variables

| Variable | Source |
|----------|--------|
| `NEXT_PUBLIC_FIREBASE_*` | Firebase Console → Project Settings → Web app |
| `GEMINI_API_KEY` | Google AI Studio → Get API Key |

---

## Tech Stack (Google-First)

| Layer | Technology |
|-------|------------|
| AI Brain | **Google Gemini 2.0 Flash** via `@google/generative-ai` |
| Auth | **Firebase Authentication** (Google Sign-In) |
| Database | **Cloud Firestore** |
| Frontend | Next.js 15, React, TypeScript, Tailwind CSS |
| Deploy | Firebase Hosting + Google AI Studio |

---

## Project Structure

```
VibeGuru/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Landing
│   │   ├── login/page.tsx        # Google sign-in
│   │   ├── dashboard/page.tsx    # Main app
│   │   └── api/
│   │       ├── plan/route.ts     # Generate plan
│   │       ├── replan/route.ts   # Dynamic replanning
│   │       └── chat/route.ts     # AI coach chat
│   ├── components/               # UI components
│   ├── contexts/AuthContext.tsx  # Firebase auth state
│   └── lib/
│       ├── prompts.ts            # VibeGuru system instruction
│       ├── gemini.ts             # Gemini API client
│       ├── firebase.ts           # Firebase init
│       └── firestore.ts          # Plan persistence
├── firestore.rules               # Security rules
└── .env.example
```

---

## Key Features (Evaluation Alignment)

| Feature | Criteria Hit |
|---------|--------------|
| 4-step agent workflow (Decompose/Prioritize/Schedule/Headstart) | Agentic Depth 20% |
| Eisenhower Matrix prioritization | Problem Solving 20% |
| Dynamic replanning when plans change | Innovation 20% |
| Gemini + Firebase + AI Studio | Google Technologies 15% |
| Clean dashboard UX | Product Experience 10% |
| Next.js + API routes + Firestore | Technical Implementation 10% |
| End-to-end working flow | Completeness 5% |

---

## The VibeGuru Brain (4-Step Agent)

1. **Decompose** — 3–5 sub-tasks, each under 2 hours
2. **Prioritize** — Eisenhower Matrix (Urgent/Important quadrants)
3. **Schedule** — Day-by-day plan using user's daily hours
4. **Headstart** — Copy-paste ready outline, draft, or research summary

System instruction lives in `src/lib/prompts.ts` — paste the same text into Google AI Studio for deployment.

---

## Development Status

- [x] Project scaffolding (Next.js + Tailwind)
- [x] VibeGuru system prompt & Gemini integration
- [x] Plan / Replan / Chat API routes
- [x] Dashboard with plan form & viewer
- [x] Firebase Auth (Google) + Firestore persistence
- [x] Landing page
- [ ] Your Firebase project configured (`.env.local`)
- [ ] Deploy to Firebase Hosting / AI Studio
- [ ] Google Doc submission written

---

## Author

**Padm Parmar** — Built for the **Vibe2Ship Hackathon**

Powered by Google Gemini, Firebase Auth, and Cloud Firestore.
