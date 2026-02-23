import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { ScoreCircle } from "@/components/ScoreCircle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileUp, Brain, BarChart3, AlertTriangle } from "lucide-react";
import { mockDashboardData } from "@/lib/mock-data";
import { motion } from "framer-motion";

const fadeIn = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
};

export default function Dashboard() {
  const navigate = useNavigate();
  const data = mockDashboardData;

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        <motion.div {...fadeIn} transition={{ duration: 0.4 }}>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Your skill assessment overview</p>
        </motion.div>

        {/* Quick Actions */}
        <motion.div {...fadeIn} transition={{ duration: 0.4, delay: 0.1 }} className="flex flex-wrap gap-3">
          <Button variant="glow" onClick={() => navigate("/upload-resume")}>
            <FileUp className="mr-2 h-4 w-4" /> Upload Resume
          </Button>
          <Button variant="secondary" onClick={() => navigate("/quiz/generate")}>
            <Brain className="mr-2 h-4 w-4" /> Generate Quiz
          </Button>
          <Button variant="outline" onClick={() => navigate("/analytics")}>
            <BarChart3 className="mr-2 h-4 w-4" /> View Analytics
          </Button>
        </motion.div>

        {/* Score Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.div {...fadeIn} transition={{ delay: 0.15 }}>
            <Card className="glass-card">
              <CardContent className="flex items-center justify-between p-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Resume Score</p>
                  <p className="text-3xl font-bold font-mono text-score-high">{data.resumeScore}</p>
                  <p className="text-xs text-muted-foreground mt-1">out of 100</p>
                </div>
                <ScoreCircle score={data.resumeScore} size={80} />
              </CardContent>
            </Card>
          </motion.div>

          <motion.div {...fadeIn} transition={{ delay: 0.2 }}>
            <Card className="glass-card">
              <CardContent className="flex items-center justify-between p-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Latest Quiz</p>
                  <p className="text-3xl font-bold font-mono text-score-high">{data.latestQuizScore}</p>
                  <p className="text-xs text-muted-foreground mt-1">out of 100</p>
                </div>
                <ScoreCircle score={data.latestQuizScore} size={80} />
              </CardContent>
            </Card>
          </motion.div>

          <motion.div {...fadeIn} transition={{ delay: 0.25 }}>
            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="h-4 w-4 text-accent" />
                  <p className="text-sm text-muted-foreground">Weak Topics</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {data.weakTopics.map((topic) => (
                    <Badge key={topic} variant="secondary" className="text-xs">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Recent Quizzes */}
        <motion.div {...fadeIn} transition={{ delay: 0.3 }}>
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg">Recent Quiz Attempts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {data.quizHistory.map((quiz, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                    <div>
                      <p className="font-medium text-sm text-foreground">{quiz.topic}</p>
                      <p className="text-xs text-muted-foreground">{quiz.date}</p>
                    </div>
                    <span className={`font-mono font-bold ${quiz.score >= 80 ? "text-score-high" : quiz.score >= 50 ? "text-score-medium" : "text-score-low"}`}>
                      {quiz.score}%
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
