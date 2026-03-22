import { create } from "zustand";
import { questions, QUESTIONS_PER_LEVEL } from "@/data/questions";

function shuffleArray<T>(array: T[]): T[] {
  return [...array].sort(() => Math.random() - 0.5);
}

export type Screen = "home" | "question" | "results";

interface QuizState {
  screen: Screen;
  currentLevel: number;
  currentQuestionIndex: number;
  selectedAnswer: number | null;
  isAnswerRevealed: boolean;
  correctCount: number;
  totalAnswered: number;
  sessionCorrect: number;
  sessionTotal: number;

  sessionQuestions: typeof questions;
  isFinalLevelComplete: boolean;
  
  startQuiz: () => void;
  selectAnswer: (index: number) => void;
  nextQuestion: () => void;
  continueQuiz: () => void;
  resetQuiz: () => void;

  getCurrentQuestion: () => (typeof questions)[0] | undefined;
  getAccuracy: () => number;
  getSessionScore: () => number;
  getInsightMessage: () => string;
}

function getSessionQuestions(level: number) {
  const levelName = levelNames[level];

  const levelQuestions = questions.filter(
    (q) => q.category === levelName
  );

  const shuffled = shuffleQuestions(levelQuestions);

  return shuffled.slice(0, QUESTIONS_PER_LEVEL); // 👈 THIS LINE IS THE FIX
}

// function getSessionQuestions(level: number) {
//   const start = ((level - 1) * QUESTIONS_PER_LEVEL) % questions.length;
//   const end = start + QUESTIONS_PER_LEVEL;
//   if (end <= questions.length) {
//     return questions.slice(start, end);
//   }
//   return [...questions.slice(start), ...questions.slice(0, end - questions.length)];
// }

export const levelNames: Record<number, string> = {
  1: "Awareness",
  2: "Thought Patterns",
  3: "Emotional Guidance",
  4: "Beliefs",
  5: "Allowing",
  6: "Momentum",
  7: "Appreciation",
  8: "Trust",
  9: "Alignment",
  10: "Deliberate Creation",
};

function shuffleQuestions(array: typeof questions) {
  return array
    .map((q) => ({ ...q, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ sort, ...q }) => q);
}

export const useQuizStore = create<QuizState>((set, get) => ({
  screen: "home",
  currentLevel: 1,
  currentQuestionIndex: 0,
  selectedAnswer: null,
  isAnswerRevealed: false,
  correctCount: 0,
  totalAnswered: 0,
  sessionCorrect: 0,
  sessionTotal: 0,
  
  sessionQuestions: [] as typeof questions,
  isFinalLevelComplete: false,
  startQuiz: () => {
    const state = get();
    const sessionQs = getSessionQuestions(state.currentLevel);

    set({
      screen: "question",
      currentQuestionIndex: 0,
      selectedAnswer: null,
      isAnswerRevealed: false,
      sessionCorrect: 0,
      sessionTotal: 0,
      sessionQuestions: sessionQs, // ✅ LOCKED
    });
  },

  selectAnswer: (index) => {
    const state = get();
    if (state.isAnswerRevealed) return;

    // const sessionQs = getSessionQuestions(state.currentLevel);
    // const question = sessionQs[state.currentQuestionIndex];
    const question = state.sessionQuestions[state.currentQuestionIndex];
    const isCorrect = index === question.correctIndex;

    set({
      selectedAnswer: index,
      isAnswerRevealed: true,
      correctCount: isCorrect ? state.correctCount + 1 : state.correctCount,
      totalAnswered: state.totalAnswered + 1,
      sessionCorrect: isCorrect ? state.sessionCorrect + 1 : state.sessionCorrect,
      sessionTotal: state.sessionTotal + 1,
    });
  },

  nextQuestion: () => {
    const state = get();
    const sessionQs = state.sessionQuestions;
    const nextIndex = state.currentQuestionIndex + 1;

    // If finished all questions in this level
    if (nextIndex >= sessionQs.length) {
      const isFinal = state.currentLevel >= 10;

      set({
        screen: "results",
        selectedAnswer: null,
        isAnswerRevealed: false,
        isFinalLevelComplete: isFinal,
      });
    } else {
      // 👇 THIS WAS MISSING
      set({
        currentQuestionIndex: nextIndex,
        selectedAnswer: null,
        isAnswerRevealed: false,
      });
    }
  },

  continueQuiz: () => {
    const state = get();

    // If user finished final level → go home
    if (state.isFinalLevelComplete) {
      set({
        screen: "home",
        isFinalLevelComplete: false,
      });
      return;
    }

    const nextLevel = state.currentLevel + 1;

    // 👇 Generate NEW questions for next level
    const newQuestions = getSessionQuestions(nextLevel);

    set({
      screen: "question", // 👈 go straight into quiz
      currentLevel: nextLevel,
      currentQuestionIndex: 0,
      selectedAnswer: null,
      isAnswerRevealed: false,
      sessionCorrect: 0,
      sessionTotal: 0,
      sessionQuestions: newQuestions, // 👈 IMPORTANT
    });
  },

  resetQuiz: () => {
    set({
      screen: "home",
      currentLevel: 1,
      currentQuestionIndex: 0,
      selectedAnswer: null,
      isAnswerRevealed: false,
      correctCount: 0,
      totalAnswered: 0,
      sessionCorrect: 0,
      sessionTotal: 0,
    });
  },

  getSessionQuestions: () => {
    return getSessionQuestions(get().currentLevel);
  },

  getCurrentQuestion: () => {
    const state = get();
    return state.sessionQuestions[state.currentQuestionIndex];
    // const sessionQs = getSessionQuestions(state.currentLevel);
    // return sessionQs[state.currentQuestionIndex];
  },

  getAccuracy: () => {
    const { totalAnswered, correctCount } = get();
    if (totalAnswered === 0) return 0;
    return Math.round((correctCount / totalAnswered) * 100);
  },

  getSessionScore: () => {
    const { sessionTotal, sessionCorrect } = get();
    if (sessionTotal === 0) return 0;
    return Math.round((sessionCorrect / sessionTotal) * 100);
  },

  getInsightMessage: () => {
    const score = get().getSessionScore();
    if (score === 100) return "Perfect score! You're on fire!";
    if (score >= 80) return "Great job! You really know your stuff.";
    if (score >= 60) return "Solid effort! Keep pushing forward.";
    if (score >= 40) return "Good try! Practice makes perfect.";
    return "Keep going — every attempt makes you stronger.";
  },
}));
