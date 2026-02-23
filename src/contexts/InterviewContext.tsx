import { createContext, useContext, useState, ReactNode } from "react";

export interface RoundResult {
  name: string;
  score: number;
  answers: { question: string; answer: string }[];
}

interface InterviewContextType {
  currentRound: string;
  setCurrentRound: (round: string) => void;
  codingResult: RoundResult | null;
  setCodingResult: (r: RoundResult) => void;
  technicalResult: RoundResult | null;
  setTechnicalResult: (r: RoundResult) => void;
  managerResult: RoundResult | null;
  setManagerResult: (r: RoundResult) => void;
  hrResult: RoundResult | null;
  setHrResult: (r: RoundResult) => void;
  resetInterview: () => void;
}

const InterviewContext = createContext<InterviewContextType | null>(null);

export function InterviewProvider({ children }: { children: ReactNode }) {
  const [currentRound, setCurrentRound] = useState("hub");
  const [codingResult, setCodingResult] = useState<RoundResult | null>(null);
  const [technicalResult, setTechnicalResult] = useState<RoundResult | null>(null);
  const [managerResult, setManagerResult] = useState<RoundResult | null>(null);
  const [hrResult, setHrResult] = useState<RoundResult | null>(null);

  const resetInterview = () => {
    setCurrentRound("hub");
    setCodingResult(null);
    setTechnicalResult(null);
    setManagerResult(null);
    setHrResult(null);
  };

  return (
    <InterviewContext.Provider
      value={{
        currentRound, setCurrentRound,
        codingResult, setCodingResult,
        technicalResult, setTechnicalResult,
        managerResult, setManagerResult,
        hrResult, setHrResult,
        resetInterview,
      }}
    >
      {children}
    </InterviewContext.Provider>
  );
}

export function useInterview() {
  const ctx = useContext(InterviewContext);
  if (!ctx) throw new Error("useInterview must be used within InterviewProvider");
  return ctx;
}
