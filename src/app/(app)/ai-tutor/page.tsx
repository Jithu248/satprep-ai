"use client";

import { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Loader2, Sparkles, Trash2 } from "lucide-react";
import { ChatMessage } from "@/types";
import clsx from "clsx";

const tutorResponses: Record<string, string> = {
  math: "Great question about math! For SAT Math, focus on these key areas:\n\n1. **Heart of Algebra** — Linear equations, inequalities, and systems\n2. **Problem Solving & Data** — Ratios, percentages, and statistical analysis\n3. **Passport to Advanced Math** — Quadratics, polynomials, and functions\n4. **Additional Topics** — Geometry, trigonometry, and complex numbers\n\nWould you like me to explain any specific topic in detail?",
  reading: "For SAT Reading, here are the key strategies:\n\n1. **Read the questions first** — Know what to look for before reading the passage\n2. **Focus on main idea** — Identify the author's purpose and central argument\n3. **Evidence-based answers** — Always find textual evidence to support your choice\n4. **Vocabulary in context** — Don't rely on memorized definitions; use surrounding context\n\nWhat specific reading skill would you like to practice?",
  writing: "SAT Writing & Language tips:\n\n1. **Grammar rules** — Subject-verb agreement, pronoun clarity, modifier placement\n2. **Transitions** — Connect ideas logically between sentences and paragraphs\n3. **Conciseness** — Eliminate redundancy and wordiness\n4. **Punctuation** — Master commas, semicolons, colons, and dashes\n\nWhich grammar concept would you like me to explain further?",
  strategy: "Here are top SAT test-taking strategies:\n\n1. **Time management** — Don't spend more than 1-2 minutes per question\n2. **Process of elimination** — Remove obviously wrong answers first\n3. **No penalty for guessing** — Always answer every question\n4. **Read carefully** — Many wrong answers come from misreading the question\n5. **Practice with timing** — Take full practice tests under real conditions\n\nWould you like specific strategies for any section?",
  default: "I'm your AI SAT tutor! I can help you with:\n\n- **Math concepts** — Algebra, geometry, functions, and more\n- **Reading strategies** — Comprehension, analysis, and evidence-based reasoning\n- **Writing & Grammar** — Grammar rules, transitions, and sentence structure\n- **Test strategies** — Time management, scoring, and study planning\n\nJust ask me anything about SAT prep, and I'll provide detailed explanations and tips!",
};

export default function AITutorPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hi! I'm your SAT AI Tutor. I can help you understand concepts, solve problems, and develop test-taking strategies. What would you like to work on today?",
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    await new Promise((r) => setTimeout(r, 1500));

    const lower = input.toLowerCase();
    let response = tutorResponses.default;
    if (lower.includes("math") || lower.includes("algebra") || lower.includes("geometry")) {
      response = tutorResponses.math;
    } else if (lower.includes("read") || lower.includes("passage") || lower.includes("comprehension")) {
      response = tutorResponses.reading;
    } else if (lower.includes("writ") || lower.includes("grammar") || lower.includes("punctuation")) {
      response = tutorResponses.writing;
    } else if (lower.includes("strat") || lower.includes("tips") || lower.includes("score") || lower.includes("time")) {
      response = tutorResponses.strategy;
    }

    const assistantMessage: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: response,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, assistantMessage]);
    setLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: "Hi! I'm your SAT AI Tutor. What would you like to work on?",
        timestamp: new Date().toISOString(),
      },
    ]);
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col pt-12 lg:pt-0">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-light">
            <MessageSquare className="h-5 w-5 text-accent" />
          </div>
          <div>
            <h1 className="text-xl font-bold">AI Tutor</h1>
            <p className="text-xs text-muted">Your personal SAT study assistant</p>
          </div>
        </div>
        <button onClick={clearChat} className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-muted transition-colors hover:bg-card-hover hover:text-foreground">
          <Trash2 className="h-4 w-4" />
          Clear
        </button>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto rounded-2xl border border-border bg-card p-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={clsx("flex", msg.role === "user" ? "justify-end" : "justify-start")}
          >
            <div
              className={clsx(
                "max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                msg.role === "user"
                  ? "bg-accent text-white"
                  : "bg-background text-foreground"
              )}
            >
              {msg.role === "assistant" && (
                <div className="mb-2 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-accent" />
                  <span className="text-xs font-medium text-accent">SAT Tutor</span>
                </div>
              )}
              <div className="whitespace-pre-wrap">{msg.content}</div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="flex items-center gap-2 rounded-2xl bg-background px-4 py-3 text-sm text-muted">
              <Loader2 className="h-4 w-4 animate-spin text-accent" />
              Thinking...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="mt-4 flex gap-3">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about SAT math, reading, writing, or test strategies..."
          className="flex-1 resize-none rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          rows={1}
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-white transition-colors hover:bg-accent-hover disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
