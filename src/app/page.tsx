import Link from "next/link";
import {
  Brain,
  Target,
  BarChart3,
  BookOpen,
  Zap,
  MessageSquare,
  GraduationCap,
  Clock,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Star,
} from "lucide-react";

const features = [
  { icon: Brain, title: "AI Question Solver", desc: "Paste any SAT question and get instant, step-by-step solutions powered by AI." },
  { icon: MessageSquare, title: "AI Tutor Chat", desc: "Chat with your personal AI tutor for explanations, tips, and strategy guidance." },
  { icon: Target, title: "Smart Practice", desc: "Adaptive practice sessions that target your weak areas and reinforce strengths." },
  { icon: BarChart3, title: "Performance Analytics", desc: "Detailed insights into your progress with actionable recommendations." },
  { icon: Clock, title: "Timed Mock Tests", desc: "Full-length SAT practice tests with realistic timing and scoring." },
  { icon: BookOpen, title: "Vocabulary Builder", desc: "Master essential SAT vocabulary with smart flashcards and spaced repetition." },
  { icon: Zap, title: "Daily Study Plans", desc: "AI-generated personalized study plans that adapt to your schedule and goals." },
  { icon: GraduationCap, title: "Weakness Detection", desc: "Automatically identifies weak topics and creates targeted improvement plans." },
];

const stats = [
  { value: "200+", label: "Practice Questions" },
  { value: "AI", label: "Powered Tutoring" },
  { value: "3", label: "SAT Sections Covered" },
  { value: "24/7", label: "Available Anytime" },
];

const testimonials = [
  { name: "Sarah M.", score: "1520", quote: "SATPrep AI helped me improve by 200 points in just 2 months. The AI tutor is like having a private teacher.", rating: 5 },
  { name: "James L.", score: "1480", quote: "The smart practice feature knew exactly what I needed to work on. Best SAT prep tool I've used.", rating: 5 },
  { name: "Priya K.", score: "1550", quote: "The mock tests and analytics gave me real confidence going into test day. Highly recommended!", rating: 5 },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold">SATPrep AI</span>
            </div>
            <div className="hidden items-center gap-8 md:flex">
              <a href="#features" className="text-sm text-muted transition-colors hover:text-foreground">Features</a>
              <a href="#testimonials" className="text-sm text-muted transition-colors hover:text-foreground">Testimonials</a>
              <a href="#pricing" className="text-sm text-muted transition-colors hover:text-foreground">Pricing</a>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/login" className="text-sm text-muted transition-colors hover:text-foreground">
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
              >
                Start Free
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-16">
        {/* Background gradient effects */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-accent/10 blur-[128px]" />
          <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-purple-500/10 blur-[128px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted">
            <Sparkles className="h-4 w-4 text-accent" />
            AI-Powered SAT Preparation
          </div>

          <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Boost Your SAT Score{" "}
            <span className="gradient-text">with AI</span>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted sm:text-xl">
            Smart practice, personalized analytics, and AI tutoring designed to
            maximize your SAT score. Study smarter, not harder.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/signup"
              className="group flex items-center gap-2 rounded-xl bg-accent px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-lg hover:shadow-accent/25"
            >
              Start Free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/ai-solver"
              className="flex items-center gap-2 rounded-xl border border-border bg-card px-8 py-3.5 text-base font-semibold text-foreground transition-all hover:bg-card-hover"
            >
              <Brain className="h-4 w-4 text-accent" />
              Try AI Solver
            </Link>
          </div>

          {/* Stats */}
          <div className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-8 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-accent">{stat.value}</div>
                <div className="mt-1 text-sm text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-4 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
              Everything you need to{" "}
              <span className="gradient-text">ace the SAT</span>
            </h2>
            <p className="mx-auto max-w-2xl text-muted">
              Comprehensive tools and AI-powered features designed to help you
              reach your target score efficiently.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-accent/30 hover:bg-card-hover"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light">
                  <feature.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="px-4 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
              Students love <span className="gradient-text">SATPrep AI</span>
            </h2>
            <p className="mx-auto max-w-2xl text-muted">
              Join thousands of students who improved their scores with our
              AI-powered platform.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-2xl border border-border bg-card p-6">
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                  ))}
                </div>
                <p className="mb-4 text-sm leading-relaxed text-muted">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-medium">{t.name}</span>
                  <span className="rounded-full bg-accent-light px-3 py-1 text-xs font-semibold text-accent">
                    SAT: {t.score}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="px-4 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
              Simple, transparent <span className="gradient-text">pricing</span>
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-8">
              <h3 className="mb-2 text-xl font-bold">Free</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-muted">/month</span>
              </div>
              <ul className="mb-8 space-y-3">
                {["50 practice questions/day", "Basic analytics", "Vocabulary flashcards", "1 mock test/week"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted">
                    <CheckCircle2 className="h-4 w-4 text-success" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="block w-full rounded-xl border border-border py-3 text-center font-medium transition-colors hover:bg-card-hover">
                Get Started
              </Link>
            </div>

            <div className="relative rounded-2xl border border-accent bg-card p-8 glow">
              <div className="absolute -top-3 right-6 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
                Popular
              </div>
              <h3 className="mb-2 text-xl font-bold">Pro</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">$19</span>
                <span className="text-muted">/month</span>
              </div>
              <ul className="mb-8 space-y-3">
                {["Unlimited practice questions", "AI Tutor chat", "AI Question solver", "Advanced analytics", "Unlimited mock tests", "Daily study plans", "Smart revision system", "Priority support"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted">
                    <CheckCircle2 className="h-4 w-4 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="block w-full rounded-xl bg-accent py-3 text-center font-semibold text-white transition-colors hover:bg-accent-hover">
                Start Pro Trial
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-24">
        <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-card p-12 text-center">
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
            Ready to boost your SAT score?
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-muted">
            Join thousands of students using AI to prepare smarter and score
            higher on the SAT.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-3.5 font-semibold text-white transition-all hover:bg-accent-hover"
          >
            Start Free Today
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-4 py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold">SATPrep AI</span>
          </div>
          <p className="text-sm text-muted">
            &copy; {new Date().getFullYear()} SATPrep AI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
