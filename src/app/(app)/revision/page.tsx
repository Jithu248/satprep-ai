"use client";

import { useState } from "react";
import { RotateCcw, CheckCircle2, XCircle, ArrowRight, Brain, Zap } from "lucide-react";
import { mathQuestions, readingQuestions, writingQuestions } from "@/data/questions";
import clsx from "clsx";


const revisionQuestions = [
  ...mathQuestions.filter((q) => q.difficulty === "hard" || q.topic === "Geometry"),
  ...writingQuestions.filter((q) => q.topic === "Transitions" || q.topic === "Conciseness"),
  ...readingQuestions.filter((q) => q.difficulty === "hard"),
];

export default function RevisionPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [results, setResults] = useState<Record<string, boolean>>({});

  const question = revisionQuestions[currentIndex];
  const answered = selected !== null;
  const totalAttempted = Object.keys(results).length;
  const totalCorrect = Object.values(results).filter(Boolean).length;

  const handleSelect = (i: number) => {
    if (answered) return;
    setSelected(i);
    setResults((prev) => ({ ...prev, [question.id]: i === question.correctAnswer }));
  };

  const nextQuestion = () => {
    setSelected(null);
    setCurrentIndex((i) => (i + 1) % revisionQuestions.length);
  };

  const resetRevision = () => {
    setCurrentIndex(0);
    setSelected(null);
    setResults({});
  };

  return (
    <div className="space-y-6 pt-12 lg:pt-0">
      <div className="flex items-center justify-between">
        <div>
          <div className="mb-2 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10">
              <RotateCcw className="h-5 w-5 text-orange-400" />
            </div>
            <h1 className="text-3xl font-bold">Smart Revision</h1>
          </div>
          <p className="text-muted">AI-curated questions targeting your weak areas</p>
        </div>
        <button
          onClick={resetRevision}
          className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-muted transition-colors hover:bg-card-hover hover:text-foreground"
        >
          <RotateCcw className="h-4 w-4" />
          Reset
        </button>
      </div>

      {/* Info banner */}
      <div className="flex items-center gap-3 rounded-2xl border border-accent/20 bg-accent-light p-4">
        <Zap className="h-5 w-5 text-accent" />
        <p className="text-sm">
          These questions are selected from your <span className="font-semibold text-accent">weak topics</span>: Geometry, Transitions, and Conciseness.
        </p>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-6 rounded-2xl border border-border bg-card p-4">
        <div className="flex items-center gap-2">
          <Brain className="h-4 w-4 text-muted" />
          <span className="text-sm text-muted">Progress:</span>
          <span className="text-sm font-bold">{totalAttempted}/{revisionQuestions.length}</span>
        </div>
        {totalAttempted > 0 && (
          <>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-success" />
              <span className="text-sm font-medium text-success">{totalCorrect} correct</span>
            </div>
            <div className="flex items-center gap-2">
              <XCircle className="h-4 w-4 text-danger" />
              <span className="text-sm font-medium text-danger">{totalAttempted - totalCorrect} wrong</span>
            </div>
          </>
        )}
      </div>

      {/* Question */}
      {question && (
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="mb-4 flex items-center gap-2">
            <span className="text-sm font-medium text-muted">
              Question {currentIndex + 1} of {revisionQuestions.length}
            </span>
            <span className={clsx(
              "rounded-full px-2.5 py-0.5 text-xs font-medium",
              question.difficulty === "easy" && "bg-success/10 text-success",
              question.difficulty === "medium" && "bg-warning/10 text-warning",
              question.difficulty === "hard" && "bg-danger/10 text-danger"
            )}>
              {question.difficulty}
            </span>
            <span className="rounded-full bg-accent-light px-2.5 py-0.5 text-xs font-medium text-accent capitalize">
              {question.type} · {question.topic}
            </span>
          </div>

          <p className="mb-6 text-lg font-medium leading-relaxed">{question.question}</p>

          <div className="space-y-3">
            {question.options.map((option, i) => (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                disabled={answered}
                className={clsx(
                  "flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all",
                  !answered && "border-border hover:border-accent/50 hover:bg-card-hover",
                  answered && i === question.correctAnswer && "border-success/50 bg-success/5",
                  answered && i === selected && i !== question.correctAnswer && "border-danger/50 bg-danger/5",
                  answered && i !== selected && i !== question.correctAnswer && "border-border opacity-50"
                )}
              >
                <span className={clsx(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold",
                  !answered && "bg-border text-muted",
                  answered && i === question.correctAnswer && "bg-success/20 text-success",
                  answered && i === selected && i !== question.correctAnswer && "bg-danger/20 text-danger"
                )}>
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="flex-1">{option}</span>
                {answered && i === question.correctAnswer && <CheckCircle2 className="h-5 w-5 text-success" />}
                {answered && i === selected && i !== question.correctAnswer && <XCircle className="h-5 w-5 text-danger" />}
              </button>
            ))}
          </div>

          {answered && (
            <div className="mt-4 space-y-3">
              <div className="rounded-xl bg-accent-light p-4 text-sm leading-relaxed">
                <span className="font-medium text-accent">Explanation: </span>
                {question.explanation}
              </div>
              <div className="flex justify-end">
                <button
                  onClick={nextQuestion}
                  className="flex items-center gap-2 rounded-xl bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
                >
                  Next Question
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
