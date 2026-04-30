"use client";

import { useState } from "react";
import { Brain, Send, Loader2, Sparkles, Copy, Check } from "lucide-react";

interface Solution {
  answer: string;
  steps: string[];
  explanation: string;
}

export default function AISolverPage() {
  const [question, setQuestion] = useState("");
  const [solution, setSolution] = useState<Solution | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSolve = async () => {
    if (!question.trim()) return;
    setLoading(true);
    setSolution(null);

    // Simulate AI processing
    await new Promise((r) => setTimeout(r, 2000));

    const q = question.toLowerCase();
    let result: Solution;

    if (q.includes("3x") && q.includes("7") && q.includes("22")) {
      result = {
        answer: "x = 5",
        steps: [
          "Start with the equation: 3x + 7 = 22",
          "Subtract 7 from both sides: 3x = 22 - 7 = 15",
          "Divide both sides by 3: x = 15 / 3 = 5",
        ],
        explanation: "This is a basic linear equation. Isolate the variable by performing inverse operations on both sides.",
      };
    } else if (q.includes("area") || q.includes("circle")) {
      result = {
        answer: "Use the formula A = πr²",
        steps: [
          "Identify the given values (area, radius, or diameter).",
          "Apply the circle area formula: A = πr²",
          "If area is given, solve for radius: r = √(A/π)",
          "If radius is given, compute: A = πr²",
          "Double the radius to find diameter if needed.",
        ],
        explanation: "Circle problems on the SAT often involve converting between area, circumference, radius, and diameter.",
      };
    } else {
      result = {
        answer: "Solution processed",
        steps: [
          "Analyzing the question type and identifying key information.",
          "Applying relevant SAT problem-solving strategies.",
          "Working through the solution methodically.",
          "Checking the answer for reasonableness.",
        ],
        explanation: "Connect your OpenAI API key in Settings to get detailed AI-powered solutions for any SAT question. The solver supports Math, Reading, and Writing questions.",
      };
    }

    setSolution(result);
    setLoading(false);
  };

  const handleCopy = () => {
    if (!solution) return;
    const text = `Answer: ${solution.answer}\n\nSteps:\n${solution.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}\n\nExplanation: ${solution.explanation}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 pt-12 lg:pt-0">
      <div>
        <div className="mb-2 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-light">
            <Brain className="h-5 w-5 text-accent" />
          </div>
          <h1 className="text-3xl font-bold">AI Question Solver</h1>
        </div>
        <p className="text-muted">Paste any SAT question and get an instant step-by-step solution</p>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6">
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Paste your SAT question here... e.g., 'If 3x + 7 = 22, what is the value of x?'"
          className="w-full resize-none rounded-xl border border-border bg-background p-4 text-sm leading-relaxed text-foreground placeholder:text-muted/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          rows={5}
        />
        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs text-muted">
            <Sparkles className="mr-1 inline h-3 w-3 text-accent" />
            Supports Math, Reading, and Writing questions
          </p>
          <button
            onClick={handleSolve}
            disabled={loading || !question.trim()}
            className="flex items-center gap-2 rounded-xl bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Solving...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Solve
              </>
            )}
          </button>
        </div>
      </div>

      {solution && (
        <div className="rounded-2xl border border-border bg-card p-6 animate-fade-in">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Solution</h2>
            <button onClick={handleCopy} className="flex items-center gap-1.5 text-sm text-muted hover:text-foreground">
              {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>

          <div className="mb-6 rounded-xl bg-accent-light p-4">
            <p className="text-sm font-medium text-muted">Answer</p>
            <p className="mt-1 text-xl font-bold text-accent">{solution.answer}</p>
          </div>

          <div className="mb-6">
            <p className="mb-3 text-sm font-medium text-muted">Step-by-step Solution</p>
            <div className="space-y-3">
              {solution.steps.map((step, i) => (
                <div key={i} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-accent text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <p className="text-sm leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-background p-4">
            <p className="text-sm font-medium text-muted">Explanation</p>
            <p className="mt-1 text-sm leading-relaxed">{solution.explanation}</p>
          </div>
        </div>
      )}
    </div>
  );
}
