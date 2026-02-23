export const mockResumeAnalysis = {
  score: 78,
  strengths: [
    "Strong technical skills in React and TypeScript",
    "Relevant project experience with modern frameworks",
    "Clear and well-structured resume format",
    "Good use of quantifiable achievements",
  ],
  weaknesses: [
    "Missing cloud computing certifications",
    "Limited leadership experience mentioned",
    "No contributions to open-source projects",
  ],
  missingSkills: ["Docker", "Kubernetes", "AWS", "CI/CD", "System Design"],
  suggestions: [
    "Add cloud certifications (AWS/GCP/Azure)",
    "Include open-source contributions or side projects",
    "Quantify impact in previous roles with metrics",
    "Add a professional summary section",
  ],
  extractedData: {
    skills: ["React", "TypeScript", "Node.js", "Python", "PostgreSQL", "Git", "REST APIs", "GraphQL", "Tailwind CSS", "MongoDB"],
    projects: [
      { name: "E-Commerce Platform", description: "Full-stack web application with payment integration" },
      { name: "Task Management App", description: "Real-time collaborative task manager using WebSocket" },
      { name: "Data Analytics Dashboard", description: "Interactive dashboard with charts and data visualization" },
    ],
    certifications: [
      "Meta Front-End Developer Certificate",
      "Google Data Analytics Professional Certificate",
    ],
  },
};

export const mockQuizQuestions = [
  {
    id: 1,
    type: "mcq" as const,
    question: "What is the virtual DOM in React?",
    options: [
      "A direct copy of the browser DOM",
      "A lightweight in-memory representation of the real DOM",
      "A database for storing component state",
      "A CSS rendering engine",
    ],
    correctAnswer: 1,
  },
  {
    id: 2,
    type: "mcq" as const,
    question: "Which hook is used for side effects in React?",
    options: ["useState", "useEffect", "useContext", "useReducer"],
    correctAnswer: 1,
  },
  {
    id: 3,
    type: "descriptive" as const,
    question: "Explain the difference between SQL and NoSQL databases. When would you choose one over the other?",
  },
  {
    id: 4,
    type: "mcq" as const,
    question: "What does TypeScript's 'interface' keyword define?",
    options: [
      "A class implementation",
      "A shape of an object for type-checking",
      "A function declaration",
      "A variable scope",
    ],
    correctAnswer: 1,
  },
  {
    id: 5,
    type: "mcq" as const,
    question: "Which HTTP method is idempotent?",
    options: ["POST", "PATCH", "PUT", "None of the above"],
    correctAnswer: 2,
  },
];

export const mockQuizResult = {
  overallScore: 82,
  totalQuestions: 5,
  correctAnswers: 4,
  topicBreakdown: [
    { topic: "React", score: 90, total: 2, correct: 2 },
    { topic: "TypeScript", score: 100, total: 1, correct: 1 },
    { topic: "Databases", score: 70, total: 1, correct: 0 },
    { topic: "HTTP", score: 100, total: 1, correct: 1 },
  ],
  feedback: "Strong performance in frontend technologies. Consider deepening your understanding of database concepts and system design patterns.",
  recommendations: [
    "Practice SQL query optimization",
    "Study database normalization techniques",
    "Review REST API best practices",
    "Explore system design fundamentals",
  ],
};

export const mockDashboardData = {
  resumeScore: 78,
  latestQuizScore: 82,
  weakTopics: ["System Design", "Cloud Computing", "Database Optimization"],
  quizHistory: [
    { date: "2026-02-20", score: 72, topic: "React" },
    { date: "2026-02-18", score: 85, topic: "TypeScript" },
    { date: "2026-02-15", score: 65, topic: "Node.js" },
    { date: "2026-02-12", score: 78, topic: "Databases" },
    { date: "2026-02-10", score: 90, topic: "CSS" },
  ],
  scoreHistory: [
    { date: "Feb 10", score: 65 },
    { date: "Feb 12", score: 70 },
    { date: "Feb 15", score: 68 },
    { date: "Feb 18", score: 78 },
    { date: "Feb 20", score: 82 },
  ],
};

export const mockTopics = [
  "React", "TypeScript", "Node.js", "Python", "Databases",
  "System Design", "Data Structures", "Algorithms", "REST APIs", "GraphQL",
];
