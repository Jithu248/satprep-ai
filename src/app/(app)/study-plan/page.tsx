"use client";

import { useState } from "react";
import { CalendarDays, CheckCircle2, Circle, Clock, BookOpen, Brain, Languages, RotateCcw, Sparkles } from "lucide-react";
import clsx from "clsx";
import { StudyTask } from "@/types";

const generateDailyPlan = (): StudyTask[] => [
  { id: "t1", title: "Review Algebra concepts", type: "review", duration: 20, completed: false, section: "math" },
  { id: "t2", title: "Practice 10 Math questions", type: "practice", duration: 25, completed: false, section: "math" },
  { id: "t3", title: "Read passage & answer questions", type: "practice", duration: 20, completed: false, section: "reading" },
  { id: "t4", title: "Grammar drill — Transitions", type: "practice", duration: 15, completed: false, section: "writing" },
  { id: "t5", title: "Study 10 vocabulary words", type: "vocabulary", duration: 15, completed: false },
  { id: "t6", title: "Review weak topics", type: "review", duration: 15, completed: false },
];

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function StudyPlanPage() {
  const [tasks, setTasks] = useState<StudyTask[]>(generateDailyPlan());
  const [selectedDay, setSelectedDay] = useState(3); // Thursday

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalMinutes = tasks.reduce((sum, t) => sum + t.duration, 0);
  const completedMinutes = tasks.filter((t) => t.completed).reduce((sum, t) => sum + t.duration, 0);

  const getTaskIcon = (type: string) => {
    switch (type) {
      case "practice": return BookOpen;
      case "review": return RotateCcw;
      case "mock-test": return Clock;
      case "vocabulary": return Languages;
      default: return Brain;
    }
  };

  const regeneratePlan = () => {
    setTasks(generateDailyPlan().map((t) => ({ ...t, id: `${t.id}-${Date.now()}` })));
  };

  return (
    <div className="space-y-6 pt-12 lg:pt-0">
      <div className="flex items-center justify-between">
        <div>
          <div className="mb-2 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-light">
              <CalendarDays className="h-5 w-5 text-accent" />
            </div>
            <h1 className="text-3xl font-bold">Study Plan</h1>
          </div>
          <p className="text-muted">AI-generated daily study plan tailored to your goals</p>
        </div>
        <button
          onClick={regeneratePlan}
          className="flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
        >
          <Sparkles className="h-4 w-4" />
          Regenerate
        </button>
      </div>

      {/* Week selector */}
      <div className="flex gap-2 overflow-x-auto">
        {weekDays.map((day, i) => (
          <button
            key={day}
            onClick={() => setSelectedDay(i)}
            className={clsx(
              "flex flex-col items-center rounded-xl px-5 py-3 text-sm font-medium transition-colors",
              selectedDay === i ? "bg-accent text-white" : "border border-border bg-card text-muted hover:bg-card-hover"
            )}
          >
            <span className="text-xs">{day}</span>
            <span className="mt-1 text-lg font-bold">{28 + i}</span>
          </button>
        ))}
      </div>

      {/* Progress */}
      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="font-semibold">Today&apos;s Progress</p>
            <p className="text-xs text-muted">{completedCount}/{tasks.length} tasks · {completedMinutes}/{totalMinutes} min</p>
          </div>
          <span className="text-2xl font-bold text-accent">
            {Math.round((completedCount / tasks.length) * 100)}%
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-border">
          <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${(completedCount / tasks.length) * 100}%` }} />
        </div>
      </div>

      {/* Tasks */}
      <div className="space-y-3">
        {tasks.map((task) => {
          const Icon = getTaskIcon(task.type);
          return (
            <button
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className={clsx(
                "flex w-full items-center gap-4 rounded-2xl border p-5 text-left transition-all",
                task.completed ? "border-success/20 bg-success/5" : "border-border bg-card hover:border-accent/30 hover:bg-card-hover"
              )}
            >
              {task.completed ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
              ) : (
                <Circle className="h-5 w-5 shrink-0 text-muted" />
              )}
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-light">
                <Icon className="h-5 w-5 text-accent" />
              </div>
              <div className="flex-1">
                <p className={clsx("font-medium", task.completed && "line-through text-muted")}>{task.title}</p>
                <div className="mt-1 flex items-center gap-3 text-xs text-muted">
                  <span className="capitalize">{task.type}</span>
                  {task.section && <span className="capitalize">· {task.section}</span>}
                  <span>· {task.duration} min</span>
                </div>
              </div>
              <div className="rounded-lg bg-background px-3 py-1 text-xs font-medium text-muted">
                {task.duration} min
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
