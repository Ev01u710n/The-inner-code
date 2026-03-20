export interface Question {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
  category: string;
}

export const questions: Question[] = [
  {
    id: 1,
    text: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correctIndex: 2,
    category: "Geography",
  },
  {
    id: 2,
    text: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctIndex: 1,
    category: "Science",
  },
  {
    id: 3,
    text: "Who painted the Mona Lisa?",
    options: ["Van Gogh", "Picasso", "Michelangelo", "Leonardo da Vinci"],
    correctIndex: 3,
    category: "Art",
  },
  {
    id: 4,
    text: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
    correctIndex: 2,
    category: "Geography",
  },
  {
    id: 5,
    text: "In what year did World War II end?",
    options: ["1943", "1944", "1945", "1946"],
    correctIndex: 2,
    category: "History",
  },
  {
    id: 6,
    text: "What is the chemical symbol for gold?",
    options: ["Ag", "Fe", "Au", "Pt"],
    correctIndex: 2,
    category: "Science",
  },
  {
    id: 7,
    text: "How many sides does a hexagon have?",
    options: ["5", "6", "7", "8"],
    correctIndex: 1,
    category: "Math",
  },
  {
    id: 8,
    text: "Which programming language was created by Guido van Rossum?",
    options: ["Java", "Ruby", "Python", "Rust"],
    correctIndex: 2,
    category: "Technology",
  },
  {
    id: 9,
    text: "What is the tallest mountain in the world?",
    options: ["K2", "Mount Kilimanjaro", "Mount Everest", "Mont Blanc"],
    correctIndex: 2,
    category: "Geography",
  },
  {
    id: 10,
    text: "Which element has the atomic number 1?",
    options: ["Helium", "Carbon", "Hydrogen", "Oxygen"],
    correctIndex: 2,
    category: "Science",
  },
];

export const TOTAL_LEVELS = 5;
export const QUESTIONS_PER_LEVEL = 2;
