import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { ScoreCircle } from "@/components/ScoreCircle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useInterview } from "@/contexts/InterviewContext";
import { mockInterviewResults } from "@/lib/interview-mock-data";
import { RotateCcw, Trophy, TrendingUp, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function InterviewResults() {
  const navigate = useNavigate();
  const { codingResult, technicalResult, managerResult, hrResult, resetInterview } = useInterview();

  // Use real results if available, fallback to mock
  const rounds = [
    codingResult || mockInterviewResults.rounds[0],
    technicalResult || mockInterviewResults.rounds[1],
    managerResult || mockInterviewResults.rounds[2],
    hrResult || mockInterviewResults.rounds[3],
  ].map((r, i) => ({
    ...mockInterviewResults.rounds[i],
    score: "answers" in r ? r.score : (r as typeof mockInterviewResults.rounds[0]).score,
  }));

  const overall = Math.round(rounds.reduce((s, r) => s + r.score, 0) / rounds.length);

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Interview Performance</h1>
          <p className="text-muted-foreground">Your complete mock interview assessment</p>
        </div>

        {/* Overall Score */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <Card className="glass-card">
            <CardContent className="flex flex-col sm:flex-row items-center gap-6 p-8">
              <ScoreCircle score={overall} size={130} label="Overall Score" />
              <div className="text-center sm:text-left flex-1">
                <div className="flex items-center gap-2 justify-center sm:justify-start mb-2">
                  <Trophy className="h-5 w-5 text-accent" />
                  <h2 className="text-xl font-bold text-foreground">
                    {overall >= 80 ? "Outstanding Performance!" : overall >= 60 ? "Good Performance" : "Keep Practicing"}
                  </h2>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {mockInterviewResults.overallFeedback}
                </p>
                <Badge className="mt-3" variant="secondary">
                  {mockInterviewResults.recommendation}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Round-by-Round Breakdown */}
        <div className="space-y-3">
          {rounds.map((round, i) => (
            <motion.div
              key={round.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
            >
              <Card className="glass-card">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{round.name}</CardTitle>
                    <span className={`font-mono text-lg font-bold ${
                      round.score >= 80 ? "text-score-high" : round.score >= 60 ? "text-score-medium" : "text-score-low"
                    }`}>
                      {round.score}%
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Progress value={round.score} className="h-2" />
                  <p className="text-sm text-muted-foreground">{round.feedback}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs font-medium text-foreground flex items-center gap-1 mb-1.5">
                        <TrendingUp className="h-3 w-3 text-score-high" /> Strengths
                      </p>
                      <ul className="space-y-1">
                        {round.strengths.map((s) => (
                          <li key={s} className="text-xs text-muted-foreground">• {s}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-foreground flex items-center gap-1 mb-1.5">
                        <AlertCircle className="h-3 w-3 text-score-medium" /> Improvements
                      </p>
                      <ul className="space-y-1">
                        {round.improvements.map((im) => (
                          <li key={im} className="text-xs text-muted-foreground">• {im}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="flex gap-3">
          <Button
            variant="glow"
            onClick={() => {
              resetInterview();
              navigate("/interview");
            }}
          >
            <RotateCcw className="mr-2 h-4 w-4" /> Retake Interview
          </Button>
          <Button variant="outline" onClick={() => navigate("/dashboard")}>
            Back to Dashboard
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
