export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

export interface Question {
  id: string;
  type: "math" | "reading" | "writing";
  difficulty: "easy" | "medium" | "hard";
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  topic: string;
}

export interface MockTest {
  id: string;
  title: string;
  sections: TestSection[];
  duration: number;
  totalQuestions: number;
}

export interface TestSection {
  type: "math" | "reading" | "writing";
  questions: Question[];
  timeLimit: number;
}

export interface UserProgress {
  totalQuestionsAttempted: number;
  correctAnswers: number;
  streakDays: number;
  lastActive: string;
  sectionProgress: {
    math: SectionProgress;
    reading: SectionProgress;
    writing: SectionProgress;
  };
  weakTopics: string[];
  strongTopics: string[];
}

export interface SectionProgress {
  attempted: number;
  correct: number;
  accuracy: number;
  topicBreakdown: Record<string, { attempted: number; correct: number }>;
}

export interface FlashCard {
  id: string;
  word: string;
  definition: string;
  example: string;
  difficulty: "easy" | "medium" | "hard";
  mastered: boolean;
}

export interface StudyPlan {
  id: string;
  date: string;
  tasks: StudyTask[];
  completed: boolean;
}

export interface StudyTask {
  id: string;
  title: string;
  type: "practice" | "review" | "mock-test" | "vocabulary";
  duration: number;
  completed: boolean;
  section?: "math" | "reading" | "writing";
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface AnalyticsData {
  weeklyProgress: { day: string; score: number }[];
  sectionScores: { section: string; score: number }[];
  recentTests: { date: string; score: number; total: number }[];
  studyTime: { date: string; minutes: number }[];
}
