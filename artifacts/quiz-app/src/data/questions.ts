export interface Question {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
  category: string;
  level: number;
}

export const questions: Question[] = [
  {
    id: 1,
    text: "What do you feel awareness is?",
    options: ["Ignoring thoughts", "Noticing your thoughts", "Controlling others", "Forcing focus"],
    correctIndex: 1,
    category: "Awareness",
    level: 1,
  },
  {
    id: 2,
    text: "When someone becomes aware of their thoughts, what usually happens first?",
    options: ["Their thoughts disappear", "Reality immediately changes", "They notice how their thinking affects their feelings", "Their emotions stop completely"],
    correctIndex: 2,
    category: "Awareness",
    level: 1,
  },
  {
    id: 3,
    text: "Which statement best describes awareness?",
    options: ["Awareness means suppressing negative feelings", "Awareness means noticing what is happening inside you", "Awareness means judging your thoughts", "Awareness means eliminating all problems"],
    correctIndex: 1,
    category: "Awareness",
    level: 1,
  },
  {
    id: 4,
    text: "You suddenly realize you have been worrying all morning, what has just happened?",
    options: ["Control", "Awareness", "Resistance", "Distraction"],
    correctIndex: 1,
    category: "Awareness",
    level: 1,
  },
  {
    id: 5,
    text: "Why is awareness important?",
    options: ["It allows you to notice what you are thinking and feeling", "It eliminates problems instantly", "It removes emotions permanently", "It prevents change"],
    correctIndex: 0,
    category: "Awareness",
    level: 1,
  },
  {
    id: 6,
    text: "What is a thought pattern?",
    options: ["A random thought that appears once", "A repeated way of thinking about situations", "A physical habit", "An emotional reaction"],
    correctIndex: 1,
    category: "Thought Patterns",
    level: 2,
  },
  {
    id: 7,
    text: "Why do you think thought patterns often repeat?",
    options: ["The brain enjoys repetition", "Thoughts never change", "Emotions eliminate change", "Repeated thinking strengthens mental pathways"],
    correctIndex: 3,
    category: "Thought Patterns",
    level: 2,
  },
  {
    id: 8,
    text: "What happens when someone repeatedly focuses on the same worry?",
    options: ["The worry disappears", "Emotions stop", "A thought loop may develop", "Reality stops changing"],
    correctIndex: 2,
    category: "Thought Patterns",
    level: 2,
  },
  {
    id: 9,
    text: "What is a thought loop?",
    options: ["A single positive thought", "A physical behavior", "An external situation", "A repeated cycle of similar thoughts"],
    correctIndex: 3,
    category: "Thought Patterns",
    level: 2,
  },
  {
    id: 10,
    text: "Which example shows a negative thought loop?",
    options: ["I’ll figure this out.", "'This always goes wrong for me.' repeated several times", "Let’s try again.", "I appreciate what worked."],
    correctIndex: 1,
    category: "Thought Patterns",
    level: 2,
  },
  
  {
    id: 11,
    text: "When you feel a strong negative emotion, what is the most effective first move?",
    options: ["Allow the feeling and redirect your thoughts", "Suppress the feeling", "Analyze the feeling deeply", "Ignore it"],
    correctIndex: 0,
    category: "Emotional Guidance",
    level: 3,
  },
  {
    id: 12,
    text: "Why is redirecting thoughts important during a negative emotional state?",
    options: ["It removes emotions instantly", "It eliminates thinking", "It stops feeding the current emotional momentum", "It controls reality"],
    correctIndex: 2,
    category: "Emotional Guidance",
    level: 3,
  },
  {
    id: 13,
    text: "What happens when you continue thinking negative thoughts during a negative emotion?",
    options: ["The emotion fades quickly", "The thought disappears", "Nothing changes", "The emotion strengthens"],
    correctIndex: 3,
    category: "Emotional Guidance",
    level: 3,
  },
  {
    id: 14,
    text: "What is the purpose of allowing an emotion?",
    options: ["To let it pass naturally without resistance", "To stay in it longer", "To eliminate it instantly", "To ignore it"],
    correctIndex: 0,
    category: "Emotional Guidance",
    level: 3,
  },
  {
    id: 15,
    text: "Which action supports emotional redirection?",
    options: ["Repeating the same negative thought", "Choosing a different, better-feeling thought", "Ignoring the emotion", "Suppressing the feeling"],
    correctIndex: 1,
    category: "Emotional Guidance",
    level: 3,
  },
  {
    id: 16,
    text: "What is a belief?",
    options: ["A thought repeated enough to feel true", "A random thought", "An emotion", "A physical action"],
    correctIndex: 0,
    category: "Beliefs",
    level: 4,
  },
  {
    id: 17,
    text: "Beliefs are typically formed..",
    options: ["Through one experience", "Through ignoring thoughts", "Through repeated thinking", "Through emotions only"],
    correctIndex: 2,
    category: "Beliefs",
    level: 4,
  },
  {
    id: 18,
    text: "What happens when a thought is repeated often?",
    options: ["It disappears", "It becomes a belief", "It stops emotions", "It becomes random"],
    correctIndex: 1,
    category: "Beliefs",
    level: 4,
  },
  {
    id: 19,
    text: "Why do repeated thoughts become beliefs?",
    options: ["The brain resists repetition", "The brain begins to accept them as true", "Emotions eliminate them", "Reality forces them"],
    correctIndex: 1,
    category: "Beliefs",
    level: 4,
  },
  {
    id: 20,
    text: "Which example shows belief formation?",
    options: ["Thinking something once", "Avoiding reflection", "Ignoring thoughts", "Repeating 'I can’t do this' many times"],
    correctIndex: 3,
    category: "Beliefs",
    level: 4,
  },
];

export const TOTAL_LEVELS = 10;
export const QUESTIONS_PER_LEVEL = 5;
