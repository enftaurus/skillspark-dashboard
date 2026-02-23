export const mockCodingQuestion = {
  id: 1,
  title: "Two Sum",
  difficulty: "Medium",
  description: `Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.`,
  examples: [
    {
      input: "nums = [2,7,11,15], target = 9",
      output: "[0,1]",
      explanation: "Because nums[0] + nums[1] == 9, we return [0, 1].",
    },
    {
      input: "nums = [3,2,4], target = 6",
      output: "[1,2]",
      explanation: "Because nums[1] + nums[2] == 6, we return [1, 2].",
    },
  ],
  starterCode: `def two_sum(nums, target):
    # Write your solution here
    pass`,
  constraints: [
    "2 <= nums.length <= 10^4",
    "-10^9 <= nums[i] <= 10^9",
    "-10^9 <= target <= 10^9",
    "Only one valid answer exists.",
  ],
  topics: ["Array", "Hash Table"],
};

export const mockCodingResult = {
  score: 85,
  testCasesPassed: 17,
  totalTestCases: 20,
  timeComplexity: "O(n)",
  spaceComplexity: "O(n)",
  feedback:
    "Good solution using hash map approach. Consider edge cases with negative numbers and duplicate values.",
};

export interface InterviewQuestion {
  id: number;
  question: string;
  expectedTopics: string[];
  timeLimit: number; // seconds
}

export const technicalQuestions: InterviewQuestion[] = [
  {
    id: 1,
    question:
      "Can you explain the difference between a stack and a queue? Please give me a real-world example of each data structure and when you would use one over the other.",
    expectedTopics: ["LIFO", "FIFO", "use cases"],
    timeLimit: 120,
  },
  {
    id: 2,
    question:
      "Walk me through how you would design a RESTful API for a social media application. What endpoints would you create and how would you handle authentication?",
    expectedTopics: ["REST", "endpoints", "auth", "HTTP methods"],
    timeLimit: 180,
  },
  {
    id: 3,
    question:
      "What is the difference between SQL and NoSQL databases? In what scenarios would you choose one over the other for a production application?",
    expectedTopics: ["relational", "document", "scalability", "ACID"],
    timeLimit: 120,
  },
];

export const managerQuestions: InterviewQuestion[] = [
  {
    id: 1,
    question:
      "Tell me about a time when you had to deal with a difficult team member or a conflict within your team. How did you handle the situation and what was the outcome?",
    expectedTopics: ["conflict resolution", "communication", "outcome"],
    timeLimit: 180,
  },
  {
    id: 2,
    question:
      "Describe a project where you had to manage tight deadlines. How did you prioritize tasks and ensure the project was delivered on time?",
    expectedTopics: ["prioritization", "time management", "delivery"],
    timeLimit: 150,
  },
  {
    id: 3,
    question:
      "How do you stay updated with the latest technology trends? Can you share an example where you introduced a new technology or process that improved your team's productivity?",
    expectedTopics: ["continuous learning", "innovation", "impact"],
    timeLimit: 120,
  },
];

export const hrQuestions: InterviewQuestion[] = [
  {
    id: 1,
    question:
      "Why are you interested in this position and what motivates you to join our company? What do you know about our organization and culture?",
    expectedTopics: ["motivation", "company knowledge", "cultural fit"],
    timeLimit: 120,
  },
  {
    id: 2,
    question:
      "Where do you see yourself in five years? How does this role align with your long-term career goals and professional development plans?",
    expectedTopics: ["career goals", "growth", "alignment"],
    timeLimit: 120,
  },
  {
    id: 3,
    question:
      "What are your salary expectations for this role? Are you open to negotiation based on the overall compensation package including benefits?",
    expectedTopics: ["salary", "negotiation", "benefits"],
    timeLimit: 90,
  },
];

export const mockInterviewResults = {
  overall: 76,
  rounds: [
    {
      name: "Coding Round",
      score: 85,
      feedback:
        "Demonstrated strong problem-solving skills with clean code. Good understanding of time complexity.",
      strengths: [
        "Clean code structure",
        "Optimal time complexity",
        "Good variable naming",
      ],
      improvements: [
        "Consider more edge cases",
        "Add inline comments for clarity",
      ],
    },
    {
      name: "Technical Round",
      score: 78,
      feedback:
        "Solid understanding of core concepts. Could elaborate more on system design aspects.",
      strengths: [
        "Strong fundamentals",
        "Clear explanations",
        "Good examples",
      ],
      improvements: [
        "Deepen system design knowledge",
        "Practice articulating trade-offs",
      ],
    },
    {
      name: "Manager Round",
      score: 72,
      feedback:
        "Good communication skills. STAR method usage could be improved for behavioral questions.",
      strengths: [
        "Honest and transparent",
        "Shows leadership potential",
        "Collaborative mindset",
      ],
      improvements: [
        "Use STAR method more consistently",
        "Prepare more specific examples",
      ],
    },
    {
      name: "HR Round",
      score: 70,
      feedback:
        "Adequate responses but could show more enthusiasm and research about the company.",
      strengths: [
        "Professional demeanor",
        "Clear career goals",
        "Flexible on terms",
      ],
      improvements: [
        "Research company more thoroughly",
        "Prepare stronger why-us answer",
      ],
    },
  ],
  overallFeedback:
    "You demonstrated solid technical skills and good communication. Focus on deepening system design knowledge and practicing behavioral questions using the STAR method for better results.",
  recommendation: "Proceed to next round with minor improvements needed.",
};
