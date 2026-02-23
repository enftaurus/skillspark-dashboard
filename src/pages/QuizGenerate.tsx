import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Brain, Loader2 } from "lucide-react";
import { useMockData } from "@/contexts/MockDataContext";
import { mockTopics, mockQuizQuestions } from "@/lib/mock-data";
import { api } from "@/lib/api";
import { motion } from "framer-motion";

export default function QuizGenerate() {
  const navigate = useNavigate();
  const { useMock } = useMockData();
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("medium");
  const [numQuestions, setNumQuestions] = useState([5]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    setLoading(true);
    setError("");

    try {
      if (useMock) {
        await new Promise((r) => setTimeout(r, 1500));
        navigate("/quiz/attempt", { state: { questions: mockQuizQuestions, topic } });
        return;
      }

      const result = await api("/generate-quiz", {
        method: "POST",
        body: JSON.stringify({ topic, difficulty, num_questions: numQuestions[0] }),
      });
      navigate("/quiz/attempt", { state: { questions: (result as { questions: unknown[] }).questions, topic } });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to generate quiz");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Generate Quiz</h1>
          <p className="text-muted-foreground">Create a personalized skill assessment</p>
        </div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-primary" /> Quiz Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Topic</Label>
                <Select value={topic} onValueChange={setTopic}>
                  <SelectTrigger><SelectValue placeholder="Select a topic" /></SelectTrigger>
                  <SelectContent>
                    {mockTopics.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Difficulty</Label>
                <Select value={difficulty} onValueChange={setDifficulty}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="easy">Easy</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="hard">Hard</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Number of Questions: {numQuestions[0]}</Label>
                <Slider
                  value={numQuestions}
                  onValueChange={setNumQuestions}
                  min={3}
                  max={20}
                  step={1}
                  className="py-2"
                />
              </div>

              {error && (
                <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">{error}</div>
              )}

              <Button variant="glow" className="w-full" disabled={!topic || loading} onClick={handleGenerate}>
                {loading ? <><Loader2 className="animate-spin" /> Generating...</> : "Generate Quiz"}
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
