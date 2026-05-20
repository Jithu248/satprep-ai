"use client";

import Link from "next/link";
import { Calculator, BookOpen, PenTool, ArrowRight } from "lucide-react";

const sections = [
  {
    href: "/practice/math",
    icon: Calculator,
    title: "SAT Math",
    desc: "Algebra, geometry, functions, data analysis, and advanced math topics.",
    questions: 95,
    accuracy: 75.8,
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
  },
  {
    href: "/practice/reading",
    icon: BookOpen,
    title: "SAT Reading",
    desc: "Passage comprehension, vocabulary in context, evidence-based reasoning.",
    questions: 82,
    accuracy: 79.3,
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
  },
  {
    href: "/practice/writing",
    icon: PenTool,
    title: "SAT Writing & Grammar",
    desc: "Grammar rules, sentence structure, transitions, and conciseness.",
    questions: 70,
    accuracy: 74.3,
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
  },
];

export default function PracticePage() {
  return (
    <div className="space-y-8 pt-12 lg:pt-0">
      <div>
        <h1 className="text-3xl font-bold">Practice</h1>
        <p className="mt-1 text-muted">Choose a section to start practicing</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-3">
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-accent/30 hover:bg-card-hover"
          >
            <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${section.bgColor}`}>
              <section.icon className={`h-7 w-7 ${section.color}`} />
            </div>
            <h2 className="mb-2 text-xl font-bold">{section.title}</h2>
            <p className="mb-4 text-sm leading-relaxed text-muted">{section.desc}</p>
            <div className="mb-4 h-2 overflow-hidden rounded-full bg-border">
              <div className="h-full rounded-full bg-accent" style={{ width: `${section.accuracy}%` }} />
            </div>
            <div className="flex items-center justify-between">
              <div className="text-xs text-muted">
                <span className="font-medium text-foreground">{section.questions}</span> questions attempted
              </div>
              <div className="flex items-center gap-1 text-sm font-medium text-accent">
                Start <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
