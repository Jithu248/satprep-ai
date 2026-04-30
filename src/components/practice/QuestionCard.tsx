"use client";

import { useState } from "react";
import { Question } from "@/types";
import { CheckCircle2, XCircle, Lightbulb } from "lucide-react";
import clsx from "clsx";

interface QuestionCardProps {
  question: Question;
  index: number;
  onAnswer: (correct: boolean) => void;
}

export default function QuestionCard({ question, index, onAnswer }: QuestionCardProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const answered = selected !== null;
  const isCorrect = selected === question.correctAnswer;

  const handleSelect = (optionIndex: number) => {
    if (answered) return;
    setSelected(optionIndex);
    onAnswer(optionIndex === question.correctAnswer);
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-medium text-muted">Question {index + 1}</span>
        <div className="flex items-center gap-2">
          <span
            className={clsx(
              "rounded-full px-2.5 py-0.5 text-xs font-medium",
              question.difficulty === "easy" && "bg-success/10 text-success",
              question.difficulty === "medium" && "bg-warning/10 text-warning",
              question.difficulty === "hard" && "bg-danger/10 text-danger"
            )}
          >
            {question.difficulty}
          </span>
          <span className="rounded-full bg-accent-light px-2.5 py-0.5 text-xs font-medium text-accent">
            {question.topic}
          </span>
        </div>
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
            <span
              className={clsx(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold",
                !answered && "bg-border text-muted",
                answered && i === question.correctAnswer && "bg-success/20 text-success",
                answered && i === selected && i !== question.correctAnswer && "bg-danger/20 text-danger"
              )}
            >
              {String.fromCharCode(65 + i)}
            </span>
            <span className="flex-1">{option}</span>
            {answered && i === question.correctAnswer && (
              <CheckCircle2 className="h-5 w-5 text-success" />
            )}
            {answered && i === selected && i !== question.correctAnswer && (
              <XCircle className="h-5 w-5 text-danger" />
            )}
          </button>
        ))}
      </div>

      {answered && (
        <div className="mt-4">
          <button
            onClick={() => setShowExplanation(!showExplanation)}
            className="flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover"
          >
            <Lightbulb className="h-4 w-4" />
            {showExplanation ? "Hide" : "Show"} Explanation
          </button>
          {showExplanation && (
            <div className="mt-3 rounded-xl bg-accent-light p-4 text-sm leading-relaxed text-foreground">
              {question.explanation}
            </div>
          )}
          <div className="mt-3 text-sm">
            {isCorrect ? (
              <span className="font-medium text-success">Correct! Well done.</span>
            ) : (
              <span className="font-medium text-danger">
                Incorrect. The correct answer is {String.fromCharCode(65 + question.correctAnswer)}.
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
