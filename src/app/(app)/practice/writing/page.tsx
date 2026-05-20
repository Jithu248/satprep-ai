"use client";

import { useState } from "react";
import { writingQuestions } from "@/data/questions";
import QuestionCard from "@/components/practice/QuestionCard";
import { PenTool, Trophy } from "lucide-react";

export default function WritingPracticePage() {
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const handleAnswer = (correct: boolean) => {
    setScore((prev) => ({
      correct: prev.correct + (correct ? 1 : 0),
      total: prev.total + 1,
    }));
  };

  return (
    <div className="space-y-6 pt-12 lg:pt-0">
      <div className="flex items-center justify-between">
        <div>
          <div className="mb-2 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10">
              <PenTool className="h-5 w-5 text-amber-400" />
            </div>
            <h1 className="text-3xl font-bold">Writing & Grammar Practice</h1>
          </div>
          <p className="text-muted">Grammar rules, transitions, and conciseness</p>
        </div>
        {score.total > 0 && (
          <div className="flex items-center gap-2 rounded-2xl border border-border bg-card px-5 py-3">
            <Trophy className="h-5 w-5 text-warning" />
            <span className="text-lg font-bold">{score.correct}/{score.total}</span>
            <span className="text-sm text-muted">correct</span>
          </div>
        )}
      </div>

      <div className="space-y-6">
        {writingQuestions.map((q, i) => (
          <QuestionCard key={q.id} question={q} index={i} onAnswer={handleAnswer} />
        ))}
      </div>
    </div>
  );
}
