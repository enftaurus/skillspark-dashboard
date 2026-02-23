import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { VoiceInterviewer } from "@/components/VoiceInterviewer";
import { useInterview } from "@/contexts/InterviewContext";
import {
  technicalQuestions,
  managerQuestions,
  hrQuestions,
} from "@/lib/interview-mock-data";

interface InterviewRoundPageProps {
  type: "technical" | "manager" | "hr";
}

const config = {
  technical: {
    questions: technicalQuestions,
    roundName: "Technical Round",
    interviewer: "Alex Chen — Senior Engineer",
    nextRoute: "/interview/manager",
    setResult: "setTechnicalResult" as const,
  },
  manager: {
    questions: managerQuestions,
    roundName: "Manager Round",
    interviewer: "Sarah Miller — Engineering Manager",
    nextRoute: "/interview/hr",
    setResult: "setManagerResult" as const,
  },
  hr: {
    questions: hrQuestions,
    roundName: "HR Round",
    interviewer: "David Park — HR Partner",
    nextRoute: "/interview/results",
    setResult: "setHrResult" as const,
  },
};

export default function InterviewRoundPage({ type }: InterviewRoundPageProps) {
  const navigate = useNavigate();
  const interview = useInterview();
  const cfg = config[type];

  const handleComplete = (answers: { question: string; answer: string }[]) => {
    // Calculate a mock score based on answer length (simple heuristic)
    const avgLen = answers.reduce((s, a) => s + a.answer.length, 0) / answers.length;
    const score = Math.min(95, Math.max(40, Math.round(50 + avgLen / 5)));

    interview[cfg.setResult]({
      name: cfg.roundName,
      score,
      answers,
    });

    navigate(cfg.nextRoute);
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">
        <VoiceInterviewer
          questions={cfg.questions}
          roundName={cfg.roundName}
          interviewerName={cfg.interviewer}
          onComplete={handleComplete}
        />
      </div>
    </DashboardLayout>
  );
}
