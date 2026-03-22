import { useQuizStore } from "@/store/quizStore";
import { QUESTIONS_PER_LEVEL } from "@/data/questions";

const optionLabels = ["A", "B", "C", "D"];

export default function QuestionScreen() {
  const {
    currentLevel,
    currentQuestionIndex,
    selectedAnswer,
    isAnswerRevealed,
    selectAnswer,
    nextQuestion,
    getCurrentQuestion,
  } = useQuizStore();

  const question = getCurrentQuestion();
  if (!question) return null;

  const totalQuestions = QUESTIONS_PER_LEVEL;
  const progressPct = ((currentQuestionIndex + 1) / totalQuestions) * 100;
  const isCorrect = selectedAnswer !== null && question.options[selectedAnswer]?.isCorrect === true;

  function getOptionStyle(index: number) {
    if (!isAnswerRevealed) {
      if (selectedAnswer === index) {
        return "border-primary bg-primary/5 text-foreground";
      }
      return "border-border bg-card text-foreground hover:border-primary/50 hover:bg-primary/3 cursor-pointer";
    }
    if (question.options[index]?.isCorrect) {
      return "border-emerald-500 bg-emerald-50 text-emerald-800";
    }
    if (selectedAnswer === index && !question.options[index]?.isCorrect) {
      return "border-red-400 bg-red-50 text-red-700";
    }
    return "border-border bg-card text-muted-foreground opacity-60";
  }

  function getOptionIcon(index: number) {
    if (!isAnswerRevealed) return null;
    if (question.options[index]?.isCorrect) return <span className="ml-auto text-emerald-600 font-bold text-sm">✓</span>;
    if (selectedAnswer === index) return <span className="ml-auto text-red-500 font-bold text-sm">✗</span>;
    return null;
  }

  const correctOptionText = question.options.find((o) => o.isCorrect)?.text;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-muted-foreground font-medium">
            Level {currentLevel}
          </span>
          <span className="text-sm text-muted-foreground font-medium">
            {currentQuestionIndex + 1} / {totalQuestions}
          </span>
        </div>

        <div className="w-full h-2 bg-muted rounded-full overflow-hidden mb-6">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="bg-card border border-card-border rounded-2xl shadow-md p-6 mb-4">
          <span className="inline-block text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full mb-3">
            {question.category}
          </span>
          <h2 className="text-xl font-semibold text-foreground leading-snug">
            {question.text}
          </h2>
        </div>

        <div className="space-y-3 mb-4">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => !isAnswerRevealed && selectAnswer(index)}
              disabled={isAnswerRevealed}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border-2 text-left
                transition-all duration-200 font-medium text-sm ${getOptionStyle(index)}`}
            >
              <span className={`flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold
                ${!isAnswerRevealed
                  ? "bg-muted text-muted-foreground"
                  : option.isCorrect
                    ? "bg-emerald-500 text-white"
                    : selectedAnswer === index
                      ? "bg-red-400 text-white"
                      : "bg-muted text-muted-foreground"
                }`}>
                {optionLabels[index]}
              </span>
              <span className="flex-1">{option.text}</span>
              {getOptionIcon(index)}
            </button>
          ))}
        </div>

        {isAnswerRevealed && (
          <div className={`rounded-xl border px-4 py-3 mb-4 flex items-center gap-2 transition-all duration-300
            ${isCorrect
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-red-50 border-red-200 text-red-800"
            }`}>
            <span className="text-lg">{isCorrect ? "🎉" : "💡"}</span>
            <div>
              <p className="font-semibold text-sm">
                {isCorrect ? "Correct!" : "Not quite!"}
              </p>
              {!isCorrect && (
                <p className="text-xs mt-0.5 opacity-80">
                  The answer is: <strong>{correctOptionText}</strong>
                </p>
              )}
            </div>
          </div>
        )}

        {isAnswerRevealed && (
          <button
            onClick={nextQuestion}
            className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-base
              shadow-sm transition-all duration-200 hover:brightness-95 active:scale-[0.98] active:brightness-90
              cursor-pointer"
          >
            {currentQuestionIndex + 1 >= totalQuestions ? "See Results" : "Next Question"}
          </button>
        )}
      </div>
    </div>
  );
}
