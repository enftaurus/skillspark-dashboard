import { useLocation, useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { ScoreCircle } from "@/components/ScoreCircle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Brain, BookOpen, RotateCcw } from "lucide-react";
import { mockQuizResult } from "@/lib/mock-data";
import { motion } from "framer-motion";

interface TopicBreakdown {
  topic: string;
  score: number;
  total: number;
  correct: number;
}

interface QuizResult {
  overallScore: number;
  totalQuestions: number;
  correctAnswers: number;
  topicBreakdown: TopicBreakdown[];
  feedback: string;
  recommendations: string[];
}

export default function QuizResults() {
  const location = useLocation();
  const navigate = useNavigate();
  const result: QuizResult = (location.state as { result?: QuizResult })?.result || mockQuizResult;

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Quiz Results</h1>
          <p className="text-muted-foreground">Your performance breakdown</p>
        </div>

        {/* Overall Score */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <Card className="glass-card">
            <CardContent className="flex flex-col sm:flex-row items-center gap-6 p-8">
              <ScoreCircle score={result.overallScore} size={120} label="Overall Score" />
              <div className="text-center sm:text-left">
                <h2 className="text-xl font-bold text-foreground">
                  {result.overallScore >= 80 ? "Excellent!" : result.overallScore >= 60 ? "Good Job!" : "Keep Practicing!"}
                </h2>
                <p className="text-muted-foreground text-sm mt-1">
                  You answered {result.correctAnswers} out of {result.totalQuestions} questions correctly
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Topic Breakdown */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-base">Topic-wise Performance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {result.topicBreakdown.map((tb) => (
                <div key={tb.topic} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-foreground font-medium">{tb.topic}</span>
                    <span className="font-mono text-muted-foreground">{tb.correct}/{tb.total} · {tb.score}%</span>
                  </div>
                  <Progress value={tb.score} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* AI Feedback */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Brain className="h-4 w-4 text-primary" /> AI Feedback
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground leading-relaxed">{result.feedback}</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recommendations */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-accent" /> Learning Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {result.recommendations.map((r) => (
                  <Badge key={r} variant="secondary" className="text-xs py-1.5">{r}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="flex gap-3">
          <Button variant="glow" onClick={() => navigate("/quiz/generate")}>
            <RotateCcw className="mr-2 h-4 w-4" /> Take Another Quiz
          </Button>
          <Button variant="outline" onClick={() => navigate("/analytics")}>
            View Analytics
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
