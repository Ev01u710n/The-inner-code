import { useQuizStore } from "@/store/quizStore";
import { TOTAL_LEVELS } from "@/data/questions";

export default function ResultsScreen() {
  const {
    currentLevel,
    sessionCorrect,
    sessionTotal,
    continueQuiz,
    resetQuiz,
    getSessionScore,
    getInsightMessage,
    isFinalLevelComplete,
    restartQuiz,
    replayLevelTen,
  } = useQuizStore();

  const score = getSessionScore();
  const message = getInsightMessage();
  // const isMaxLevel = currentLevel >= TOTAL_LEVELS;

  const circumference = 2 * Math.PI * 44;
  const dashOffset = circumference - (score / 100) * circumference;

  function getScoreColor() {
    if (score === 100) return "#93E9BE";
    if (score >= 80) return "#93E9BE";
    if (score >= 60) return "#60a5fa";
    if (score >= 40) return "#fb923c";
    return "#f87171";
  }

  function getScoreEmoji() {
    if (score === 100) return "🏆";
    if (score >= 80) return "⭐";
    if (score >= 60) return "👍";
    if (score >= 40) return "📚";
    return "💪";
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <span className="text-4xl mb-2 block">{getScoreEmoji()}</span>
          <h1 className="text-2xl font-bold text-foreground">Level {currentLevel} Complete!</h1>
          <p className="text-muted-foreground text-sm mt-1">Here's how you did</p>
        </div>

        <div className="bg-card border border-card-border rounded-2xl shadow-md p-6 mb-4">
          <div className="flex flex-col items-center mb-6">
            <div className="relative w-28 h-28">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="44"
                  fill="none"
                  stroke="hsl(var(--muted))"
                  strokeWidth="8"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="44"
                  fill="none"
                  stroke={getScoreColor()}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  className="transition-all duration-700"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-foreground">{score}%</span>
                <span className="text-xs text-muted-foreground">Score</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-muted rounded-xl p-3 text-center">
              <p className="text-xl font-bold text-foreground">{sessionCorrect}</p>
              <p className="text-xs text-muted-foreground mt-0.5">Correct</p>
            </div>
            <div className="bg-muted rounded-xl p-3 text-center">
              <p className="text-xl font-bold text-foreground">{sessionTotal - sessionCorrect}</p>
              <p className="text-xs text-muted-foreground mt-0.5">Wrong</p>
            </div>
            <div className="bg-muted rounded-xl p-3 text-center">
              <p className="text-xl font-bold text-foreground">{sessionTotal}</p>
              <p className="text-xs text-muted-foreground mt-0.5">Total</p>
            </div>
          </div>

          <div className="bg-primary/8 border border-primary/20 rounded-xl px-4 py-3">
            <p className="text-sm text-foreground text-center font-medium">{message}</p>
          </div>
        </div>
        {isFinalLevelComplete && (
          <p className="text-center text-sm text-muted-foreground mb-2">
            🎉 You completed all levels — choose your next move
          </p>
        )}
        <div className="space-y-3">

          {/* Normal Levels (1–9) */}
          {!isFinalLevelComplete && (
            <>
              <button
                onClick={continueQuiz}
                className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-base
                  shadow-sm transition-all duration-200 hover:brightness-95 active:scale-[0.98] active:brightness-90
                  cursor-pointer"
              >
                Continue to Level {currentLevel + 1}
              </button>

              <button
                onClick={resetQuiz}
                className="w-full py-3.5 rounded-xl bg-muted text-muted-foreground font-medium text-base
                  border border-border transition-all duration-200 hover:bg-accent hover:text-accent-foreground
                  active:scale-[0.98] cursor-pointer"
              >
                Start Over
              </button>
            </>
          )}

          {/* Final Level Complete */}
          {isFinalLevelComplete && (
            <>
              <button
                onClick={restartQuiz}
                className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-base
                  shadow-sm transition-all duration-200 hover:brightness-95 active:scale-[0.98]"
              >
                Restart from Level 1
              </button>

              <button
                onClick={replayLevelTen}
                className="w-full py-3.5 rounded-xl bg-muted text-muted-foreground font-medium text-base
                  border border-border transition-all duration-200 hover:bg-accent hover:text-accent-foreground"
              >
                Stay on Level 10
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
