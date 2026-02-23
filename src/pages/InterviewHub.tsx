import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Mic, Users, Briefcase, ArrowRight, CheckCircle } from "lucide-react";
import { useInterview } from "@/contexts/InterviewContext";
import { motion } from "framer-motion";

const rounds = [
  {
    key: "coding",
    title: "Coding Round",
    description: "Solve a coding problem in the built-in editor",
    icon: Code2,
    route: "/interview/coding",
    duration: "30 min",
  },
  {
    key: "technical",
    title: "Technical Round",
    description: "AI interviewer asks technical concepts & system design",
    icon: Mic,
    route: "/interview/technical",
    duration: "20 min",
  },
  {
    key: "manager",
    title: "Manager Round",
    description: "Behavioral and leadership questions",
    icon: Users,
    route: "/interview/manager",
    duration: "15 min",
  },
  {
    key: "hr",
    title: "HR Round",
    description: "Culture fit, expectations, and career goals",
    icon: Briefcase,
    route: "/interview/hr",
    duration: "10 min",
  },
];

export default function InterviewHub() {
  const navigate = useNavigate();
  const { codingResult, technicalResult, managerResult, hrResult, resetInterview } = useInterview();

  const completedMap: Record<string, boolean> = {
    coding: !!codingResult,
    technical: !!technicalResult,
    manager: !!managerResult,
    hr: !!hrResult,
  };

  const allDone = Object.values(completedMap).every(Boolean);

  const getNextRound = () => {
    for (const r of rounds) {
      if (!completedMap[r.key]) return r.route;
    }
    return "/interview/results";
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Mock Interview</h1>
            <p className="text-muted-foreground">Complete all 4 rounds for a full assessment</p>
          </div>
          {(codingResult || technicalResult || managerResult || hrResult) && (
            <Button variant="ghost" size="sm" onClick={resetInterview}>
              Reset All
            </Button>
          )}
        </div>

        <div className="space-y-3">
          {rounds.map((round, i) => {
            const done = completedMap[round.key];
            return (
              <motion.div
                key={round.key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <Card className={`glass-card transition-all ${done ? "opacity-70" : "hover:border-primary/30"}`}>
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className={`rounded-lg p-2.5 ${done ? "bg-score-high/20" : "bg-secondary"}`}>
                      {done ? (
                        <CheckCircle className="h-5 w-5 text-score-high" />
                      ) : (
                        <round.icon className="h-5 w-5 text-foreground" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-foreground text-sm">{round.title}</h3>
                        <Badge variant="outline" className="text-xs">{round.duration}</Badge>
                        {done && <Badge className="bg-score-high/20 text-score-high border-0 text-xs">Completed</Badge>}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{round.description}</p>
                    </div>
                    <Button
                      variant={done ? "ghost" : "outline"}
                      size="sm"
                      onClick={() => navigate(round.route)}
                    >
                      {done ? "Redo" : "Start"}
                      <ArrowRight className="ml-1 h-3.5 w-3.5" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="flex gap-3">
          <Button variant="glow" className="flex-1" onClick={() => navigate(getNextRound())}>
            {allDone ? "View Results" : "Start Next Round"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          {allDone && (
            <Button variant="outline" onClick={() => navigate("/interview/results")}>
              View Results
            </Button>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
