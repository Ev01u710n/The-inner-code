import { useQuizStore } from "@/store/quizStore";
import { TOTAL_LEVELS, QUESTIONS_PER_LEVEL } from "@/data/questions";
import { levelNames } from "@/store/quizStore";

export default function HomeScreen() {
  const {
    currentLevel,
    totalAnswered,
    correctCount,
    startQuiz,
    getAccuracy,
  } = useQuizStore();

  const progress = ((currentLevel - 1) / TOTAL_LEVELS) * 100;
  const accuracy = getAccuracy();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
            <span className="text-3xl">🧠</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground tracking-tight">The Inner Code</h1>
          <p className="text-muted-foreground mt-1 text-sm">Expand your knowledge, level by level</p>
        </div>

        <div className="bg-card border border-card-border rounded-2xl shadow-md p-6 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Current Level</span>
              <span className="text-sm font-semibold text-primary">
                {currentLevel} / {TOTAL_LEVELS}
              </span>
            </div>
            <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${Math.max(progress, 4)}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1.5">
              {QUESTIONS_PER_LEVEL} questions per level
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-muted rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-foreground">{accuracy}%</p>
              <p className="text-xs text-muted-foreground mt-0.5">Accuracy</p>
            </div>
            <div className="bg-muted rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-foreground">{totalAnswered}</p>
              <p className="text-xs text-muted-foreground mt-0.5">Questions Answered</p>
            </div>
          </div>

          {totalAnswered > 0 && (
            <div className="bg-primary/8 border border-primary/20 rounded-xl p-3 flex items-center gap-2">
              <span className="text-primary text-sm">✓</span>
              <p className="text-sm text-foreground">
                <span className="font-semibold text-primary">{correctCount}</span> correct out of{" "}
                <span className="font-semibold">{totalAnswered}</span> answered
              </p>
            </div>
          )}

          <button
            onClick={startQuiz}
            className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-base
              shadow-sm transition-all duration-200 hover:brightness-95 active:scale-[0.98] active:brightness-90
              cursor-pointer"
          >
            {totalAnswered === 0 ? "Start Quiz" : "Continue Quiz"}
          </button>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-4">
          Level {currentLevel} of 10 • {levelNames[currentLevel]}
        </p>
      </div>
    </div>
  );
}
