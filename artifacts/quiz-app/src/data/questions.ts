export interface QuestionOption {
  text: string;
  isCorrect: boolean;
}

export interface Question {
  id: number;
  text: string;
  options: QuestionOption[];
  category: string;
}

export const questions: Question[] = [
  {
    id: 1,
    text: "What do you feel awareness is?",
    options: [
      { text: "Forcing focus", isCorrect: false },
      { text: "Noticing your thoughts", isCorrect: true },
      { text: "Ignoring thoughts", isCorrect: false },
      { text: "Controlling others", isCorrect: false },
    ],
    category: "Awareness",
  },
  {
    id: 2,
    text: "When someone becomes aware of their thoughts, what usually happens first?",
    options: [
      { text: "Their emotions stop completely", isCorrect: false },
      { text: "They notice how their thinking affects their feelings", isCorrect: true },
      { text: "Their thoughts disappear", isCorrect: false },
      { text: "Reality immediately changes", isCorrect: false },
    ],
    category: "Awareness",
  },
  {
    id: 3,
    text: "Which statement best describes awareness?",
    options: [
      { text: "Awareness means eliminating all problems", isCorrect: false },
      { text: " Awareness means noticing what is happening inside you", isCorrect: true },
      { text: "Awareness means suppressing negative feelings", isCorrect: false },
      { text: "Awareness means judging your thoughts", isCorrect: false },
    ],
    category: "Awareness",
  },
  {
    id: 4,
    text: "You suddenly realize you have been worrying all morning, what has just happened?",
    options: [
      { text: "Distraction", isCorrect: false },
      { text: "Awareness", isCorrect: true },
      { text: "Control", isCorrect: false },
      { text: "Resistance", isCorrect: false },
    ],
    category: "Awareness",
  },
  {
    id: 5,
    text: "Why is awareness important?",
    options: [
      { text: "It prevents change", isCorrect: false },
      { text: "It removes emotions permanently", isCorrect: false },
      { text: " It allows you to notice what you are thinking and feeling", isCorrect: true },
      { text: "It eliminates problems instantly", isCorrect: false },
    ],
    category: "Awareness",
  },
  {
    id: 6,
    text: "What is a thought pattern?",
    options: [
      { text: "An emotional reaction", isCorrect: false },
      { text: "A physical habit", isCorrect: false },
      { text: "A repeated way of thinking about situations", isCorrect: true },
      { text: "A random thought that appears once", isCorrect: false },
    ],
    category: "Thought Patterns",
  },
  {
    id: 7,
    text: "Why do you think thought patterns often repeat?",
    options: [
      { text: "Emotions eliminate change", isCorrect: false },
      { text: "Repeated thinking strengthens mental pathways", isCorrect: true },
      { text: "Thoughts never change", isCorrect: false },
      { text: "The brain enjoys repetition", isCorrect: false },
    ],
    category: "Thought Patterns",
  },
  {
    id: 8,
    text: "What happens when someone repeatedly focuses on the same worry?",
    options: [
      { text: "Emotions stop", isCorrect: false },
      { text: " A thought loop may develop", isCorrect: true },
      { text: "Reality stops changing", isCorrect: false },
      { text: "The worry disappears", isCorrect: false },
    ],
    category: "Thought Patterns",
  },
  {
    id: 9,
    text: "Why do you think thought patterns often repeat?",
    options: [
      { text: "Thoughts never change", isCorrect: false },
      { text: "Repeated thinking strengthens mental pathways", isCorrect: true },
      { text: "The brain enjoys repetition", isCorrect: false },
      { text: "Emotions eliminate change", isCorrect: false },
    ],
    category: "Thought Patterns",
  },
  {
    id: 10,
    text: "What is a thought loop?",
    options: [
      { text: "A physical behavior", isCorrect: false },
      { text: "A repeated cycle of similar thoughts", isCorrect: true },
      { text: "A single positive thought", isCorrect: false },
      { text: "An external situation", isCorrect: false },
    ],
    category: "Thought Patterns",
  },
  {
    id: 11,
    text: "When you feel a strong negative emotion, what is the most effective first move?",
    options: [
      { text: " Ignore it", isCorrect: false },
      { text: "Analyze the feeling deeply", isCorrect: false },
      { text: "Allow the feeling and redirect your thoughts", isCorrect: true },
      { text: "Suppress the feeling", isCorrect: false },
    ],
    category: "Emotional Guidance",
  },
  {
    id: 12,
    text: "Why is redirecting thoughts important during a negative emotional state?",
    options: [
      { text: " It controls reality", isCorrect: false },
      { text: " It stops feeding the current emotional momentum", isCorrect: true },
      { text: "It removes emotions instantly", isCorrect: false },
      { text: "It eliminates thinking", isCorrect: false },
    ],
    category: "Emotional Guidance",
  },
  {
    id: 13,
    text: "What happens when you continue thinking negative thoughts during a negative emotion?",
    options: [
      { text: "Nothing changes", isCorrect: false },
      { text: " The emotion strengthens", isCorrect: true },
      { text: "The thought disappears", isCorrect: false },
      { text: "The emotion fades quickly", isCorrect: false },
    ],
    category: "Emotional Guidance",
  },
  {
    id: 14,
    text: "What is the purpose of allowing an emotion?",
    options: [
      { text: "To eliminate it instantly", isCorrect: false },
      { text: " To let it pass naturally without resistance", isCorrect: true },
      { text: "To stay in it longer", isCorrect: false },
      { text: "To ignore it", isCorrect: false },
    ],
    category: "Emotional Guidance",
  },
  {
    id: 15,
    text: "Which action supports emotional redirection?",
    options: [
      { text: "Suppressing the feeling", isCorrect: false },
      { text: "Choosing a different, better-feeling thought", isCorrect: true },
      { text: "Repeating the same negative thought", isCorrect: false },
      { text: "Ignoring the emotion", isCorrect: false },
    ],
    category: "Emotional Guidance",
  },
  {
    id: 16,
    text: "What is a belief?",
    options: [
      { text: "An emotion", isCorrect: false },
      { text: "A thought repeated enough to feel true", isCorrect: true },
      { text: "A physical action", isCorrect: false },
      { text: "A random thought", isCorrect: false },
    ],
    category: "Beliefs",
  },
  {
    id: 17,
    text: "Beliefs are typcally formed..",
    options: [
      { text: "Through ignoring thoughts", isCorrect: false },
      { text: "Through one experience", isCorrect: false },
      { text: "Through repeated thinking", isCorrect: true },
      { text: "Through emotions only", isCorrect: false },
    ],
    category: "Beliefs",
  },
  {
    id: 18,
    text: "What happens when a thought is repeated often?",
    options: [
      { text: "It stops emotions", isCorrect: false },
      { text: "It becomes a belief", isCorrect: true },
      { text: "t becomes random", isCorrect: false },
      { text: "It disappears", isCorrect: false },
    ],
    category: "Beliefs",
  },
  {
    id: 19,
    text: "Why do repeated thoughts become beliefs?",
    options: [
      { text: "Emotions eliminate them", isCorrect: false },
      { text: "The brain begins to accept them as true", isCorrect: true },
      { text: "Reality forces them", isCorrect: false },
      { text: "The brain resists repetition", isCorrect: false },
    ],
    category: "Beliefs",
  },
  {
    id: 20,
    text: "Which example shows belief formation?",
    options: [
      { text: "Avoiding reflection", isCorrect: false },
      { text: "Thinking something once", isCorrect: false },
      { text: "Repeating \u201cI can\u2019t do this\u201d many times", isCorrect: true },
      { text: "Ignoring thoughts", isCorrect: false },
    ],
    category: "Beliefs",
  },
];

export const TOTAL_LEVELS = 10;
export const QUESTIONS_PER_LEVEL = 5;
