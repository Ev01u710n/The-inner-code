import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useQuizStore } from "@/store/quizStore";
import HomeScreen from "@/pages/HomeScreen";
import QuestionScreen from "@/pages/QuestionScreen";
import ResultsScreen from "@/pages/ResultsScreen";

const queryClient = new QueryClient();

function QuizRouter() {
  const { screen } = useQuizStore();

  if (screen === "question") return <QuestionScreen />;
  if (screen === "results") return <ResultsScreen />;
  return <HomeScreen />;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <QuizRouter />
    </QueryClientProvider>
  );
}

export default App;
