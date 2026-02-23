import { useState, useCallback } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { ScoreCircle } from "@/components/ScoreCircle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Upload, FileText, CheckCircle, XCircle, Lightbulb, AlertTriangle, Loader2 } from "lucide-react";
import { useMockData } from "@/contexts/MockDataContext";
import { mockResumeAnalysis } from "@/lib/mock-data";
import { apiFormData } from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";

interface ResumeAnalysis {
  score: number;
  strengths: string[];
  weaknesses: string[];
  missingSkills: string[];
  suggestions: string[];
  extractedData: {
    skills: string[];
    projects: { name: string; description: string }[];
    certifications: string[];
  };
}

export default function ResumeUpload() {
  const { useMock } = useMockData();
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);

  const validateFile = (f: File): boolean => {
    if (f.type !== "application/pdf") {
      setError("Only PDF files are allowed.");
      return false;
    }
    setError("");
    return true;
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped && validateFile(dropped)) setFile(dropped);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected && validateFile(selected)) setFile(selected);
  };

  const handleUpload = async () => {
    if (useMock) {
      setLoading(true);
      await new Promise((r) => setTimeout(r, 1500));
      setAnalysis(mockResumeAnalysis);
      setLoading(false);
      return;
    }

    if (!file) return;
    setLoading(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const result = await apiFormData<ResumeAnalysis>("/resume/", fd);
      setAnalysis(result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Resume Upload & Analysis</h1>
          <p className="text-muted-foreground">Upload your resume for AI-powered analysis</p>
        </div>

        {/* Upload Area */}
        {!analysis && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Card className="glass-card">
              <CardContent className="p-6">
                <div
                  className={`border-2 border-dashed rounded-xl p-10 text-center transition-colors ${
                    dragOver ? "border-primary bg-primary/5" : "border-border"
                  }`}
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                >
                  <Upload className="mx-auto h-10 w-10 text-muted-foreground mb-4" />
                  <p className="text-foreground font-medium mb-1">
                    {file ? file.name : "Drag & drop your resume here"}
                  </p>
                  <p className="text-sm text-muted-foreground mb-4">PDF files only</p>
                  <label>
                    <input type="file" accept=".pdf" className="hidden" onChange={handleFileChange} />
                    <Button variant="outline" asChild>
                      <span>Browse Files</span>
                    </Button>
                  </label>
                </div>

                {error && (
                  <div className="mt-4 p-3 rounded-lg bg-destructive/10 text-destructive text-sm flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4" /> {error}
                  </div>
                )}

                <Button
                  className="mt-4 w-full"
                  variant="glow"
                  disabled={(!file && !useMock) || loading}
                  onClick={handleUpload}
                >
                  {loading ? <><Loader2 className="animate-spin" /> Analyzing...</> : "Upload & Analyze"}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Results */}
        <AnimatePresence>
          {analysis && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {/* Score */}
              <Card className="glass-card">
                <CardContent className="flex items-center gap-6 p-6">
                  <ScoreCircle score={analysis.score} size={100} label="Resume Score" />
                  <div>
                    <h3 className="font-semibold text-foreground text-lg">Overall Assessment</h3>
                    <p className="text-sm text-muted-foreground">
                      {analysis.score >= 80 ? "Excellent resume!" : analysis.score >= 60 ? "Good resume with room for improvement." : "Needs significant improvement."}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Strengths */}
                <Card className="glass-card">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-score-high" /> Strengths
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {analysis.strengths.map((s, i) => (
                        <li key={i} className="text-sm text-foreground flex items-start gap-2">
                          <span className="text-score-high mt-1">•</span> {s}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Weaknesses */}
                <Card className="glass-card">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <XCircle className="h-4 w-4 text-score-low" /> Weaknesses
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {analysis.weaknesses.map((w, i) => (
                        <li key={i} className="text-sm text-foreground flex items-start gap-2">
                          <span className="text-score-low mt-1">•</span> {w}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {/* Missing Skills */}
              <Card className="glass-card">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Missing Skills</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {analysis.missingSkills.map((skill) => (
                      <Badge key={skill} variant="destructive" className="text-xs">{skill}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Suggestions */}
              <Card className="glass-card">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Lightbulb className="h-4 w-4 text-accent" /> Improvement Suggestions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {analysis.suggestions.map((s, i) => (
                      <li key={i} className="text-sm text-foreground flex items-start gap-2">
                        <span className="text-accent mt-1">{i + 1}.</span> {s}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Extracted Data */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="glass-card">
                  <CardHeader className="pb-3"><CardTitle className="text-base">Skills</CardTitle></CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-1.5">
                      {analysis.extractedData.skills.map((s) => (
                        <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card">
                  <CardHeader className="pb-3"><CardTitle className="text-base">Projects</CardTitle></CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {analysis.extractedData.projects.map((p) => (
                        <li key={p.name}>
                          <p className="text-sm font-medium text-foreground">{p.name}</p>
                          <p className="text-xs text-muted-foreground">{p.description}</p>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="glass-card">
                  <CardHeader className="pb-3"><CardTitle className="text-base">Certifications</CardTitle></CardHeader>
                  <CardContent>
                    <ul className="space-y-1">
                      {analysis.extractedData.certifications.map((c) => (
                        <li key={c} className="text-sm text-foreground flex items-center gap-2">
                          <FileText className="h-3 w-3 text-primary" /> {c}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <Button variant="outline" onClick={() => { setAnalysis(null); setFile(null); }}>
                Upload Another Resume
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}
