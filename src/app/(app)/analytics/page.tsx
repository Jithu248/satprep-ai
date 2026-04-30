"use client";

import { sampleAnalytics, sampleProgress } from "@/data/questions";
import { BarChart3, TrendingUp, Clock, Target } from "lucide-react";

export default function AnalyticsPage() {
  const analytics = sampleAnalytics;
  const progress = sampleProgress;
  const maxScore = Math.max(...analytics.weeklyProgress.map((d) => d.score));
  const maxTime = Math.max(...analytics.studyTime.map((d) => d.minutes));

  return (
    <div className="space-y-8 pt-12 lg:pt-0">
      <div>
        <div className="mb-2 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-light">
            <BarChart3 className="h-5 w-5 text-accent" />
          </div>
          <h1 className="text-3xl font-bold">Analytics</h1>
        </div>
        <p className="text-muted">Track your performance and identify areas for improvement</p>
      </div>

      {/* Overview cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-light">
              <Target className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold">{progress.totalQuestionsAttempted}</p>
              <p className="text-xs text-muted">Total Questions</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/10">
              <TrendingUp className="h-5 w-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {Math.round((progress.correctAnswers / progress.totalQuestionsAttempted) * 100)}%
              </p>
              <p className="text-xs text-muted">Accuracy Rate</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-warning/10">
              <Clock className="h-5 w-5 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {analytics.studyTime.reduce((sum, d) => sum + d.minutes, 0)}
              </p>
              <p className="text-xs text-muted">Minutes This Week</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10">
              <BarChart3 className="h-5 w-5 text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{analytics.recentTests[0]?.score || 0}</p>
              <p className="text-xs text-muted">Latest SAT Score</p>
            </div>
          </div>
        </div>
      </div>

      {/* Weekly progress chart */}
      <div className="rounded-2xl border border-border bg-card p-6">
        <h2 className="mb-6 text-lg font-semibold">Weekly Accuracy</h2>
        <div className="flex items-end gap-3 h-48">
          {analytics.weeklyProgress.map((d) => (
            <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
              <span className="text-xs font-medium">{d.score}%</span>
              <div className="w-full overflow-hidden rounded-t-lg bg-border" style={{ height: "100%" }}>
                <div
                  className="w-full rounded-t-lg bg-accent transition-all"
                  style={{ height: `${(d.score / maxScore) * 100}%`, marginTop: `${100 - (d.score / maxScore) * 100}%` }}
                />
              </div>
              <span className="text-xs text-muted">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Section scores */}
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="mb-6 text-lg font-semibold">Section Scores</h2>
          <div className="space-y-4">
            {analytics.sectionScores.map((s) => (
              <div key={s.section}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium">{s.section}</span>
                  <span className="text-accent">{s.score}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-border">
                  <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${s.score}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Study time */}
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="mb-6 text-lg font-semibold">Study Time (minutes)</h2>
          <div className="flex items-end gap-3 h-36">
            {analytics.studyTime.map((d) => (
              <div key={d.date} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-xs font-medium">{d.minutes}</span>
                <div className="w-full overflow-hidden rounded-t-lg bg-border" style={{ height: "100%" }}>
                  <div
                    className="w-full rounded-t-lg bg-success transition-all"
                    style={{ height: `${(d.minutes / maxTime) * 100}%`, marginTop: `${100 - (d.minutes / maxTime) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-muted">{d.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent test scores */}
      <div className="rounded-2xl border border-border bg-card p-6">
        <h2 className="mb-4 text-lg font-semibold">Recent Mock Test Scores</h2>
        <div className="space-y-3">
          {analytics.recentTests.map((test, i) => (
            <div key={i} className="flex items-center justify-between rounded-xl bg-background px-5 py-4">
              <div>
                <p className="font-medium">Practice Test {analytics.recentTests.length - i}</p>
                <p className="text-xs text-muted">{new Date(test.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-accent">{test.score}</p>
                <p className="text-xs text-muted">out of {test.total}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Weakness detection */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold">Weak Areas</h2>
          <div className="space-y-3">
            {progress.weakTopics.map((topic) => (
              <div key={topic} className="flex items-center justify-between rounded-xl bg-danger/5 px-4 py-3">
                <span className="text-sm">{topic}</span>
                <span className="rounded-full bg-danger/10 px-2.5 py-0.5 text-xs font-medium text-danger">Focus here</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold">Recommendations</h2>
          <div className="space-y-3">
            {progress.weakTopics.map((topic) => (
              <div key={topic} className="rounded-xl bg-accent-light px-4 py-3 text-sm">
                Practice more <span className="font-semibold text-accent">{topic}</span> questions to improve accuracy.
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
