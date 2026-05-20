"use client";

import Link from "next/link";
import { sampleProgress } from "@/data/questions";
import {
  Target,
  Flame,
  TrendingUp,
  BookOpen,
  Clock,
  Brain,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const quickActions = [
  { href: "/practice", icon: BookOpen, label: "Practice", desc: "Start a practice session" },
  { href: "/mock-test", icon: Clock, label: "Mock Test", desc: "Take a full practice test" },
  { href: "/ai-solver", icon: Brain, label: "AI Solver", desc: "Solve any question" },
  { href: "/vocabulary", icon: Target, label: "Vocabulary", desc: "Study flashcards" },
];

export default function DashboardPage() {
  const progress = sampleProgress;
  const accuracy = Math.round(
    (progress.correctAnswers / progress.totalQuestionsAttempted) * 100
  );

  return (
    <div className="space-y-8 pt-12 lg:pt-0">
      <div>
        <h1 className="text-3xl font-bold">Welcome back! 👋</h1>
        <p className="mt-1 text-muted">
          Keep up the momentum — you&apos;re on a {progress.streakDays}-day streak!
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-light">
              <Target className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold">{progress.totalQuestionsAttempted}</p>
              <p className="text-xs text-muted">Questions Attempted</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/10">
              <TrendingUp className="h-5 w-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold">{accuracy}%</p>
              <p className="text-xs text-muted">Overall Accuracy</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-warning/10">
              <Flame className="h-5 w-5 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold">{progress.streakDays}</p>
              <p className="text-xs text-muted">Day Streak</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10">
              <CheckCircle2 className="h-5 w-5 text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{progress.correctAnswers}</p>
              <p className="text-xs text-muted">Correct Answers</p>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold">Quick Actions</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:border-accent/30 hover:bg-card-hover"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light">
                <action.icon className="h-6 w-6 text-accent" />
              </div>
              <div className="flex-1">
                <p className="font-semibold">{action.label}</p>
                <p className="text-xs text-muted">{action.desc}</p>
              </div>
              <ArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold">Section Progress</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {(["math", "reading", "writing"] as const).map((section) => {
            const data = progress.sectionProgress[section];
            return (
              <div key={section} className="rounded-2xl border border-border bg-card p-5">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-semibold capitalize">{section}</h3>
                  <span className="text-sm font-medium text-accent">{data.accuracy}%</span>
                </div>
                <div className="mb-3 h-2 overflow-hidden rounded-full bg-border">
                  <div
                    className="h-full rounded-full bg-accent transition-all"
                    style={{ width: `${data.accuracy}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-muted">
                  <span>{data.correct}/{data.attempted} correct</span>
                  <Link href={`/practice/${section}`} className="text-accent hover:text-accent-hover">
                    Practice →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold">Areas to Improve</h2>
          <div className="space-y-3">
            {progress.weakTopics.map((topic) => (
              <div key={topic} className="flex items-center justify-between rounded-xl bg-danger/5 px-4 py-3">
                <span className="text-sm">{topic}</span>
                <span className="rounded-full bg-danger/10 px-2.5 py-0.5 text-xs font-medium text-danger">Needs work</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold">Strong Areas</h2>
          <div className="space-y-3">
            {progress.strongTopics.map((topic) => (
              <div key={topic} className="flex items-center justify-between rounded-xl bg-success/5 px-4 py-3">
                <span className="text-sm">{topic}</span>
                <span className="rounded-full bg-success/10 px-2.5 py-0.5 text-xs font-medium text-success">Strong</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
