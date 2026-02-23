import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { ChevronLeft, ChevronRight, Send, Loader2 } from "lucide-react";
import { useMockData } from "@/contexts/MockDataContext";
import { mockQuizQuestions, mockQuizResult } from "@/lib/mock-data";
import { api } from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";

interface Question {
  id: number;
  type: "mcq" | "descriptive";
  question: string;
  options?: string[];
  correctAnswer?: number;
}

export default function QuizAttempt() {
  const location = useLocation();
  const navigate = useNavigate();
  const { useMock } = useMockData();

  const questions: Question[] = (location.state as { questions?: Question[] })?.questions || mockQuizQuestions;
  const topic = (location.state as { topic?: string })?.topic || "General";

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string | number>>({});
  const [loading, setLoading] = useState(false);

  const q = questions[current];
  const progress = ((current + 1) / questions.length) * 100;

  const setAnswer = (val: string | number) => {
    setAnswers((prev) => ({ ...prev, [q.id]: val }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (useMock) {
        await new Promise((r) => setTimeout(r, 1500));
        navigate("/quiz/results", { state: { result: mockQuizResult } });
        return;
      }
      const result = await api("/submit-quiz", {
        method: "POST",
        body: JSON.stringify({ topic, answers }),
      });
      navigate("/quiz/results", { state: { result } });
    } catch {
      navigate("/quiz/results", { state: { result: mockQuizResult } });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">{topic} Quiz</h1>
            <p className="text-sm text-muted-foreground">
              Question {current + 1} of {questions.length}
            </p>
          </div>
          <span className="font-mono text-sm text-muted-foreground">
            {Object.keys(answers).length}/{questions.length} answered
          </span>
        </div>

        <Progress value={progress} className="h-2" />

        <AnimatePresence mode="wait">
          <motion.div
            key={q.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="glass-card">
              <CardContent className="p-6 space-y-6">
                <p className="text-lg font-medium text-foreground">{q.question}</p>

                {q.type === "mcq" && q.options ? (
                  <div className="space-y-3">
                    {q.options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => setAnswer(i)}
                        className={`w-full text-left p-3 rounded-lg border transition-colors text-sm ${
                          answers[q.id] === i
                            ? "border-primary bg-primary/10 text-foreground"
                            : "border-border hover:border-muted-foreground/30 text-foreground"
                        }`}
                      >
                        <span className="font-mono text-xs text-muted-foreground mr-2">
                          {String.fromCharCode(65 + i)}.
                        </span>
                        {opt}
                      </button>
                    ))}
                  </div>
                ) : (
                  <Textarea
                    placeholder="Type your answer here..."
                    value={(answers[q.id] as string) || ""}
                    onChange={(e) => setAnswer(e.target.value)}
                    rows={5}
                  />
                )}
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => setCurrent((c) => c - 1)}
            disabled={current === 0}
          >
            <ChevronLeft className="mr-1 h-4 w-4" /> Previous
          </Button>

          {current < questions.length - 1 ? (
            <Button
              variant="secondary"
              onClick={() => setCurrent((c) => c + 1)}
            >
              Next <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          ) : (
            <Button variant="glow" onClick={handleSubmit} disabled={loading}>
              {loading ? <><Loader2 className="animate-spin" /> Submitting...</> : <><Send className="mr-1 h-4 w-4" /> Submit Quiz</>}
            </Button>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
