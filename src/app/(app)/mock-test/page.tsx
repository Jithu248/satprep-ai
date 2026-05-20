"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { mockTestData } from "@/data/questions";
import { formatTime } from "@/utils/helpers";
import { Clock, AlertTriangle, CheckCircle2, XCircle, ArrowRight, RotateCcw } from "lucide-react";
import clsx from "clsx";

type Phase = "intro" | "test" | "results";

export default function MockTestPage() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [currentSection, setCurrentSection] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(mockTestData.duration * 60);

  const section = mockTestData.sections[currentSection];
  const question = section?.questions[currentQuestion];

  const finishTest = useCallback(() => {
    setPhase("results");
  }, []);

  const timeExpiredRef = useRef(false);

  useEffect(() => {
    if (phase !== "test") return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1 && !timeExpiredRef.current) {
          timeExpiredRef.current = true;
          setTimeout(() => finishTest(), 0);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [phase, finishTest]);

  const handleAnswer = (optionIndex: number) => {
    if (!question) return;
    setAnswers((prev) => ({ ...prev, [question.id]: optionIndex }));
  };

  const nextQuestion = () => {
    if (currentQuestion < section.questions.length - 1) {
      setCurrentQuestion((q) => q + 1);
    } else if (currentSection < mockTestData.sections.length - 1) {
      setCurrentSection((s) => s + 1);
      setCurrentQuestion(0);
    } else {
      finishTest();
    }
  };

  const calculateResults = () => {
    let correct = 0;
    let total = 0;
    mockTestData.sections.forEach((sec) => {
      sec.questions.forEach((q) => {
        total++;
        if (answers[q.id] === q.correctAnswer) correct++;
      });
    });
    return { correct, total, percentage: Math.round((correct / total) * 100) };
  };

  if (phase === "intro") {
    return (
      <div className="flex min-h-[80vh] items-center justify-center pt-12 lg:pt-0">
        <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-8 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-light">
            <Clock className="h-8 w-8 text-accent" />
          </div>
          <h1 className="mb-2 text-2xl font-bold">{mockTestData.title}</h1>
          <p className="mb-6 text-muted">
            {mockTestData.totalQuestions} questions · {mockTestData.duration} minutes
          </p>
          <div className="mb-6 space-y-3">
            {mockTestData.sections.map((s, i) => (
              <div key={i} className="flex items-center justify-between rounded-xl bg-background px-4 py-3 text-sm">
                <span className="capitalize font-medium">{s.type}</span>
                <span className="text-muted">{s.questions.length} questions · {s.timeLimit} min</span>
              </div>
            ))}
          </div>
          <div className="mb-6 rounded-xl bg-warning/5 p-4 text-sm text-warning">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              <span className="font-medium">Important</span>
            </div>
            <p className="mt-1 text-muted">Once started, the timer cannot be paused. Make sure you have enough time.</p>
          </div>
          <button
            onClick={() => setPhase("test")}
            className="w-full rounded-xl bg-accent py-3 font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Start Test
          </button>
        </div>
      </div>
    );
  }

  if (phase === "results") {
    const results = calculateResults();
    return (
      <div className="flex min-h-[80vh] items-center justify-center pt-12 lg:pt-0">
        <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-8 text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-accent-light">
            <span className="text-3xl font-bold text-accent">{results.percentage}%</span>
          </div>
          <h1 className="mb-2 text-2xl font-bold">Test Complete!</h1>
          <p className="mb-6 text-muted">
            You scored {results.correct} out of {results.total} questions correctly.
          </p>
          <div className="mb-6 grid grid-cols-3 gap-4">
            {mockTestData.sections.map((sec, i) => {
              const sectionCorrect = sec.questions.filter((q) => answers[q.id] === q.correctAnswer).length;
              return (
                <div key={i} className="rounded-xl bg-background p-4">
                  <p className="mb-1 text-xs capitalize text-muted">{sec.type}</p>
                  <p className="text-lg font-bold">{sectionCorrect}/{sec.questions.length}</p>
                </div>
              );
            })}
          </div>
          <div className="mb-6 space-y-2">
            {mockTestData.sections.flatMap((sec) =>
              sec.questions.map((q) => (
                <div key={q.id} className="flex items-center gap-3 rounded-lg px-3 py-2 text-left text-sm">
                  {answers[q.id] === q.correctAnswer ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                  ) : (
                    <XCircle className="h-4 w-4 shrink-0 text-danger" />
                  )}
                  <span className="truncate text-muted">{q.question}</span>
                </div>
              ))
            )}
          </div>
          <button
            onClick={() => { setPhase("intro"); setAnswers({}); setCurrentSection(0); setCurrentQuestion(0); setTimeLeft(mockTestData.duration * 60); }}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3 font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            <RotateCcw className="h-4 w-4" />
            Retake Test
          </button>
        </div>
      </div>
    );
  }

  const totalAnswered = Object.keys(answers).length;
  const totalQuestions = mockTestData.totalQuestions;

  return (
    <div className="pt-12 lg:pt-0">
      {/* Timer bar */}
      <div className="mb-6 flex items-center justify-between rounded-2xl border border-border bg-card px-6 py-4">
        <div className="flex items-center gap-4">
          <span className="text-sm capitalize font-medium text-accent">{section.type}</span>
          <span className="text-sm text-muted">
            Question {currentQuestion + 1} of {section.questions.length}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted">{totalAnswered}/{totalQuestions} answered</span>
          <div className={clsx(
            "flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-mono font-bold",
            timeLeft < 300 ? "bg-danger/10 text-danger" : "bg-card-hover text-foreground"
          )}>
            <Clock className="h-4 w-4" />
            {formatTime(timeLeft)}
          </div>
        </div>
      </div>

      {/* Question */}
      {question && (
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="mb-4 flex items-center gap-2">
            <span className={clsx(
              "rounded-full px-2.5 py-0.5 text-xs font-medium",
              question.difficulty === "easy" && "bg-success/10 text-success",
              question.difficulty === "medium" && "bg-warning/10 text-warning",
              question.difficulty === "hard" && "bg-danger/10 text-danger"
            )}>
              {question.difficulty}
            </span>
            <span className="rounded-full bg-accent-light px-2.5 py-0.5 text-xs font-medium text-accent">
              {question.topic}
            </span>
          </div>

          <p className="mb-6 text-lg font-medium leading-relaxed">{question.question}</p>

          <div className="space-y-3">
            {question.options.map((option, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                className={clsx(
                  "flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all",
                  answers[question.id] === i
                    ? "border-accent bg-accent-light"
                    : "border-border hover:border-accent/50 hover:bg-card-hover"
                )}
              >
                <span className={clsx(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold",
                  answers[question.id] === i ? "bg-accent text-white" : "bg-border text-muted"
                )}>
                  {String.fromCharCode(65 + i)}
                </span>
                <span>{option}</span>
              </button>
            ))}
          </div>

          <div className="mt-6 flex justify-end">
            <button
              onClick={nextQuestion}
              className="flex items-center gap-2 rounded-xl bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              {currentSection === mockTestData.sections.length - 1 &&
               currentQuestion === section.questions.length - 1
                ? "Finish Test"
                : "Next"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
