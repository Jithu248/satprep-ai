"use client";

import { useState } from "react";
import { vocabularyCards } from "@/data/questions";
import { Languages, RotateCcw, Check, X, ChevronLeft, ChevronRight } from "lucide-react";
import clsx from "clsx";

export default function VocabularyPage() {
  const [cards, setCards] = useState(vocabularyCards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mode, setMode] = useState<"browse" | "quiz">("browse");

  const card = cards[currentIndex];
  const mastered = cards.filter((c) => c.mastered).length;

  const nextCard = () => {
    setFlipped(false);
    setCurrentIndex((i) => (i + 1) % cards.length);
  };

  const prevCard = () => {
    setFlipped(false);
    setCurrentIndex((i) => (i - 1 + cards.length) % cards.length);
  };

  const markMastered = () => {
    setCards((prev) =>
      prev.map((c, i) => (i === currentIndex ? { ...c, mastered: !c.mastered } : c))
    );
  };

  const shuffle = () => {
    setCards((prev) => [...prev].sort(() => Math.random() - 0.5));
    setCurrentIndex(0);
    setFlipped(false);
  };

  return (
    <div className="space-y-6 pt-12 lg:pt-0">
      <div className="flex items-center justify-between">
        <div>
          <div className="mb-2 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10">
              <Languages className="h-5 w-5 text-purple-400" />
            </div>
            <h1 className="text-3xl font-bold">Vocabulary</h1>
          </div>
          <p className="text-muted">Master essential SAT vocabulary with flashcards</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={shuffle}
            className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm text-muted transition-colors hover:bg-card-hover hover:text-foreground"
          >
            <RotateCcw className="h-4 w-4" />
            Shuffle
          </button>
          <div className="flex rounded-lg border border-border">
            <button
              onClick={() => setMode("browse")}
              className={clsx("px-3 py-2 text-sm font-medium transition-colors", mode === "browse" ? "bg-accent text-white" : "text-muted hover:text-foreground")}
            >
              Browse
            </button>
            <button
              onClick={() => setMode("quiz")}
              className={clsx("px-3 py-2 text-sm font-medium transition-colors", mode === "quiz" ? "bg-accent text-white" : "text-muted hover:text-foreground")}
            >
              Quiz
            </button>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4">
        <div className="flex-1">
          <div className="mb-2 flex justify-between text-sm">
            <span className="text-muted">Mastered</span>
            <span className="font-medium">{mastered}/{cards.length}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-border">
            <div className="h-full rounded-full bg-success transition-all" style={{ width: `${(mastered / cards.length) * 100}%` }} />
          </div>
        </div>
      </div>

      {/* Flashcard */}
      {card && (
        <div className="mx-auto max-w-lg">
          <div
            onClick={() => setFlipped(!flipped)}
            className="group cursor-pointer rounded-2xl border border-border bg-card p-8 text-center transition-all hover:border-accent/30 min-h-[280px] flex flex-col items-center justify-center"
          >
            {!flipped ? (
              <>
                <span className={clsx(
                  "mb-4 inline-block rounded-full px-3 py-1 text-xs font-medium",
                  card.difficulty === "easy" && "bg-success/10 text-success",
                  card.difficulty === "medium" && "bg-warning/10 text-warning",
                  card.difficulty === "hard" && "bg-danger/10 text-danger"
                )}>
                  {card.difficulty}
                </span>
                <h2 className="mb-4 text-4xl font-bold">{card.word}</h2>
                <p className="text-sm text-muted">Tap to reveal definition</p>
              </>
            ) : (
              <>
                <h3 className="mb-2 text-lg font-semibold text-accent">{card.word}</h3>
                <p className="mb-4 text-xl font-medium">{card.definition}</p>
                <p className="rounded-xl bg-background px-4 py-3 text-sm italic text-muted">
                  &ldquo;{card.example}&rdquo;
                </p>
              </>
            )}
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-between">
            <button
              onClick={prevCard}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-muted transition-colors hover:bg-card-hover hover:text-foreground"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={markMastered}
                className={clsx(
                  "flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium transition-colors",
                  card.mastered
                    ? "bg-success/10 text-success"
                    : "border border-border text-muted hover:bg-card-hover hover:text-foreground"
                )}
              >
                {card.mastered ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                {card.mastered ? "Mastered" : "Mark Mastered"}
              </button>
            </div>

            <button
              onClick={nextCard}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-muted transition-colors hover:bg-card-hover hover:text-foreground"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <p className="mt-4 text-center text-xs text-muted">
            Card {currentIndex + 1} of {cards.length}
          </p>
        </div>
      )}

      {/* Word list */}
      <div>
        <h2 className="mb-4 text-lg font-semibold">All Words</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <button
              key={c.id}
              onClick={() => { setCurrentIndex(i); setFlipped(false); }}
              className={clsx(
                "flex items-center justify-between rounded-xl border p-4 text-left transition-all hover:bg-card-hover",
                i === currentIndex ? "border-accent bg-accent-light" : "border-border bg-card"
              )}
            >
              <div>
                <p className="font-medium">{c.word}</p>
                <p className="text-xs text-muted">{c.difficulty}</p>
              </div>
              {c.mastered && <Check className="h-4 w-4 text-success" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
