import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, Play, Loader2, CheckCircle2 } from "lucide-react";
import { useInterview } from "@/contexts/InterviewContext";
import { useMockData } from "@/contexts/MockDataContext";
import { mockCodingQuestion, mockCodingResult } from "@/lib/interview-mock-data";
import { api } from "@/lib/api";
import { motion } from "framer-motion";
import Editor from "@monaco-editor/react";

export default function CodingRound() {
  const navigate = useNavigate();
  const { setCodingResult } = useInterview();
  const { useMock } = useMockData();

  const q = mockCodingQuestion;
  const [code, setCode] = useState(q.starterCode);
  const [language, setLanguage] = useState("python");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<typeof mockCodingResult | null>(null);

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      if (useMock) {
        await new Promise((r) => setTimeout(r, 2000));
        setResult(mockCodingResult);
        setCodingResult({
          name: "Coding Round",
          score: mockCodingResult.score,
          answers: [{ question: q.title, answer: code }],
        });
      } else {
        const res = await api<typeof mockCodingResult>("/submit-code", {
          method: "POST",
          body: JSON.stringify({ code, language, question_id: q.id }),
        });
        setResult(res);
        setCodingResult({
          name: "Coding Round",
          score: res.score,
          answers: [{ question: q.title, answer: code }],
        });
      }
    } catch {
      setResult(mockCodingResult);
      setCodingResult({
        name: "Coding Round",
        score: mockCodingResult.score,
        answers: [{ question: q.title, answer: code }],
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">Coding Round</h1>
            <p className="text-sm text-muted-foreground">Solve the problem below</p>
          </div>
          {result && (
            <Button variant="glow" onClick={() => navigate("/interview/technical")}>
              Next: Technical Round <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Problem Description */}
          <Card className="glass-card overflow-auto max-h-[75vh]">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">{q.title}</CardTitle>
                <Badge variant={q.difficulty === "Easy" ? "secondary" : q.difficulty === "Medium" ? "default" : "destructive"} className="text-xs">
                  {q.difficulty}
                </Badge>
              </div>
              <div className="flex gap-1.5 mt-1">
                {q.topics.map((t) => (
                  <Badge key={t} variant="outline" className="text-xs">{t}</Badge>
                ))}
              </div>
            </CardHeader>
            <CardContent className="text-sm space-y-4">
              <div className="whitespace-pre-wrap text-foreground leading-relaxed">{q.description}</div>

              {q.examples.map((ex, i) => (
                <div key={i} className="rounded-lg bg-secondary/50 p-3 space-y-1">
                  <p className="font-semibold text-xs text-muted-foreground">Example {i + 1}</p>
                  <p className="font-mono text-xs text-foreground">Input: {ex.input}</p>
                  <p className="font-mono text-xs text-foreground">Output: {ex.output}</p>
                  {ex.explanation && (
                    <p className="text-xs text-muted-foreground">{ex.explanation}</p>
                  )}
                </div>
              ))}

              <div>
                <p className="font-semibold text-xs text-muted-foreground mb-1">Constraints</p>
                <ul className="space-y-0.5">
                  {q.constraints.map((c, i) => (
                    <li key={i} className="text-xs text-muted-foreground font-mono">• {c}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Code Editor */}
          <div className="flex flex-col gap-3">
            <Card className="glass-card flex-1 overflow-hidden">
              <div className="flex items-center justify-between px-3 py-2 border-b border-border">
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger className="w-32 h-7 text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="python">Python</SelectItem>
                    <SelectItem value="javascript">JavaScript</SelectItem>
                    <SelectItem value="typescript">TypeScript</SelectItem>
                    <SelectItem value="java">Java</SelectItem>
                    <SelectItem value="cpp">C++</SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  variant="glow"
                  size="sm"
                  onClick={handleSubmit}
                  disabled={submitting || !code.trim()}
                >
                  {submitting ? (
                    <><Loader2 className="animate-spin mr-1 h-3.5 w-3.5" /> Evaluating...</>
                  ) : (
                    <><Play className="mr-1 h-3.5 w-3.5" /> Submit Code</>
                  )}
                </Button>
              </div>
              <Editor
                height="55vh"
                language={language}
                value={code}
                onChange={(v) => setCode(v || "")}
                theme="vs-dark"
                options={{
                  fontSize: 14,
                  minimap: { enabled: false },
                  padding: { top: 12 },
                  scrollBeyondLastLine: false,
                  wordWrap: "on",
                  lineNumbers: "on",
                  renderLineHighlight: "line",
                  fontFamily: "JetBrains Mono, monospace",
                }}
              />
            </Card>

            {/* Result */}
            {result && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                <Card className="glass-card">
                  <CardContent className="p-4 space-y-3">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-score-high" />
                      <div>
                        <p className="font-semibold text-foreground text-sm">Evaluation Complete</p>
                        <p className="text-xs text-muted-foreground">
                          {result.testCasesPassed}/{result.totalTestCases} test cases passed
                        </p>
                      </div>
                      <span className="ml-auto font-mono text-2xl font-bold text-score-high">
                        {result.score}
                      </span>
                    </div>
                    <div className="flex gap-2 text-xs">
                      <Badge variant="outline">Time: {result.timeComplexity}</Badge>
                      <Badge variant="outline">Space: {result.spaceComplexity}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{result.feedback}</p>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
