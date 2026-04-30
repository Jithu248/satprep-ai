# SATPrep AI

Premium AI-powered SAT preparation web application built with Next.js 16, React, Tailwind CSS v4, and Firebase.

![SATPrep AI](https://img.shields.io/badge/SAT-Prep%20AI-6366f1?style=for-the-badge)

## Features

- **AI Question Solver** — Paste any SAT question and get instant, step-by-step solutions
- **AI Tutor Chat** — Chat with a personal AI tutor for explanations and strategy
- **Smart Practice** — Adaptive practice sessions for Math, Reading, and Writing
- **Timed Mock Tests** — Full-length practice tests with realistic timing and scoring
- **Vocabulary Builder** — Master SAT vocabulary with smart flashcards
- **Performance Analytics** — Detailed charts and insights into your progress
- **Daily Study Plans** — AI-generated personalized study plans
- **Weakness Detection** — Automatically identifies weak topics with recommendations
- **Smart Revision** — AI-curated review sessions targeting weak areas
- **User Authentication** — Email/password and Google login via Firebase Auth
- **PWA Support** — Installable as a mobile app with offline basics
- **Premium Dark Theme** — Clean, minimal, glassmorphism-inspired UI

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **UI**: [React 19](https://react.dev/), [Tailwind CSS v4](https://tailwindcss.com/)
- **Auth**: [Firebase Auth](https://firebase.google.com/docs/auth) (Email + Google)
- **Database**: [Cloud Firestore](https://firebase.google.com/docs/firestore)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 20.9+
- npm or pnpm
- Firebase project (for auth)
- OpenAI API key (optional, for AI features)

### Installation

```bash
# Clone the repository
git clone https://github.com/Jithu248/satprep-ai.git
cd satprep-ai

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

### Environment Variables

Create a `.env.local` file with your Firebase and OpenAI credentials:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
OPENAI_API_KEY=your_openai_api_key
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (app)/              # Authenticated pages (shared sidebar layout)
│   │   ├── dashboard/      # Student dashboard
│   │   ├── practice/       # Practice sections (math, reading, writing)
│   │   ├── mock-test/      # Timed mock tests
│   │   ├── ai-solver/      # AI question solver
│   │   ├── ai-tutor/       # AI chat tutor
│   │   ├── vocabulary/     # Flashcards
│   │   ├── analytics/      # Performance analytics
│   │   ├── settings/       # User settings
│   │   ├── study-plan/     # Daily study plans
│   │   └── revision/       # Smart revision
│   ├── login/              # Login page
│   ├── signup/             # Signup page
│   └── page.tsx            # Landing page
├── components/             # Reusable React components
│   ├── layout/             # Sidebar, Navbar
│   ├── practice/           # Question cards
│   └── ui/                 # Shared UI components
├── context/                # React context providers (Auth)
├── data/                   # Sample questions, vocabulary, analytics
├── hooks/                  # Custom React hooks
├── lib/                    # Firebase config, utilities
├── types/                  # TypeScript type definitions
└── utils/                  # Helper functions
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy

```bash
npm run build  # Verify build passes locally
```

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Landing | `/` | Premium hero section with features, testimonials, pricing |
| Login | `/login` | Email/password and Google authentication |
| Signup | `/signup` | New account creation |
| Dashboard | `/dashboard` | Progress overview, quick actions, section stats |
| Practice | `/practice` | Choose Math, Reading, or Writing practice |
| Math Practice | `/practice/math` | Interactive math questions with explanations |
| Reading Practice | `/practice/reading` | Comprehension and analysis questions |
| Writing Practice | `/practice/writing` | Grammar and writing questions |
| Mock Test | `/mock-test` | Full-length timed SAT practice test |
| AI Solver | `/ai-solver` | Paste questions for AI-powered solutions |
| AI Tutor | `/ai-tutor` | Chat with AI tutor for SAT help |
| Vocabulary | `/vocabulary` | Flashcard-based vocabulary builder |
| Analytics | `/analytics` | Charts, scores, weakness detection |
| Study Plan | `/study-plan` | AI-generated daily study schedule |
| Revision | `/revision` | Smart review targeting weak areas |
| Settings | `/settings` | Profile, notifications, API keys, privacy |

## License

MIT
