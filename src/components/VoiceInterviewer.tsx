import { useState, useEffect, useCallback, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Mic, MicOff, Volume2, VolumeX, User, Bot, SkipForward, Send } from "lucide-react";
import type { InterviewQuestion } from "@/lib/interview-mock-data";
import { motion, AnimatePresence } from "framer-motion";

interface VoiceInterviewerProps {
  questions: InterviewQuestion[];
  roundName: string;
  interviewerName: string;
  onComplete: (answers: { question: string; answer: string }[]) => void;
}

type Phase = "speaking" | "listening" | "reviewing" | "idle";

export function VoiceInterviewer({
  questions,
  roundName,
  interviewerName,
  onComplete,
}: VoiceInterviewerProps) {
  const [currentQ, setCurrentQ] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const [userAnswer, setUserAnswer] = useState("");
  const [answers, setAnswers] = useState<{ question: string; answer: string }[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);
  const recognitionRef = useRef<any>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const question = questions[currentQ];
  const words = question.question.split(" ");
  const progress = ((currentQ) / questions.length) * 100;

  // Clean up on unmount
  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
      recognitionRef.current?.stop();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startSpeaking = useCallback(() => {
    if (isMuted) {
      // Skip speech, just highlight words with timer
      setPhase("speaking");
      setHighlightIndex(0);
      const wordDuration = 250; // ms per word
      let idx = 0;
      const interval = setInterval(() => {
        idx++;
        if (idx >= words.length) {
          clearInterval(interval);
          setPhase("listening");
          setHighlightIndex(-1);
          setTimeLeft(question.timeLimit);
          return;
        }
        setHighlightIndex(idx);
      }, wordDuration);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(question.question);
    utterance.rate = 0.9;
    utterance.pitch = 1;

    // Try to pick a good voice
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(
      (v) => v.lang.startsWith("en") && v.name.toLowerCase().includes("female")
    ) || voices.find((v) => v.lang.startsWith("en"));
    if (preferred) utterance.voice = preferred;

    speechRef.current = utterance;
    setPhase("speaking");
    setHighlightIndex(0);

    let wordIdx = 0;
    utterance.onboundary = (e) => {
      if (e.name === "word") {
        // Estimate word index from char index
        const spoken = question.question.substring(0, e.charIndex);
        wordIdx = spoken.split(/\s+/).filter(Boolean).length;
        setHighlightIndex(wordIdx);
      }
    };

    utterance.onend = () => {
      setPhase("listening");
      setHighlightIndex(-1);
      setTimeLeft(question.timeLimit);
    };

    window.speechSynthesis.speak(utterance);
  }, [question, words.length, isMuted]);

  // Auto-start speaking when question changes
  useEffect(() => {
    const timeout = setTimeout(() => startSpeaking(), 500);
    return () => clearTimeout(timeout);
  }, [currentQ]);

  // Timer countdown during listening phase
  useEffect(() => {
    if (phase === "listening" && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            setPhase("reviewing");
            return 0;
          }
          return t - 1;
        });
      }, 1000);
      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
      };
    }
  }, [phase, timeLeft]);

  const toggleListening = () => {
    const SpeechRecognitionAPI =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognitionAPI) return;

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognitionAPI();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let transcript = "";
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      setUserAnswer(transcript);
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  };

  const submitAnswer = () => {
    const newAnswers = [...answers, { question: question.question, answer: userAnswer }];
    setAnswers(newAnswers);

    if (currentQ < questions.length - 1) {
      setUserAnswer("");
      setPhase("idle");
      setCurrentQ((c) => c + 1);
    } else {
      onComplete(newAnswers);
    }
  };

  const skipQuestion = () => {
    window.speechSynthesis.cancel();
    recognitionRef.current?.stop();
    setIsListening(false);
    const newAnswers = [...answers, { question: question.question, answer: userAnswer || "(skipped)" }];
    setAnswers(newAnswers);

    if (currentQ < questions.length - 1) {
      setUserAnswer("");
      setPhase("idle");
      setCurrentQ((c) => c + 1);
    } else {
      onComplete(newAnswers);
    }
  };

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-foreground">{roundName}</h2>
          <p className="text-sm text-muted-foreground">
            Question {currentQ + 1} of {questions.length}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMuted(!isMuted)}
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </Button>
          <Badge variant="secondary" className="font-mono">
            {phase === "listening" ? formatTime(timeLeft) : "--:--"}
          </Badge>
        </div>
      </div>

      <Progress value={progress} className="h-1.5" />

      {/* AI Interviewer Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
        >
          <Card className="glass-card">
            <CardContent className="p-5">
              <div className="flex items-start gap-3 mb-4">
                <div className={`rounded-full p-2 ${phase === "speaking" ? "gradient-primary animate-pulse" : "bg-secondary"}`}>
                  <Bot className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{interviewerName}</p>
                  <p className="text-xs text-muted-foreground">
                    {phase === "speaking" ? "Speaking..." : phase === "listening" ? "Waiting for your answer" : phase === "reviewing" ? "Time's up" : "Preparing question..."}
                  </p>
                </div>
              </div>

              {/* Highlighted Text */}
              <div className="leading-relaxed text-sm">
                {words.map((word, i) => (
                  <span
                    key={i}
                    className={`transition-colors duration-150 ${
                      i === highlightIndex
                        ? "text-primary font-semibold bg-primary/10 rounded px-0.5"
                        : i < highlightIndex
                        ? "text-foreground"
                        : "text-muted-foreground"
                    }`}
                  >
                    {word}{" "}
                  </span>
                ))}
              </div>

              {/* Expected Topics */}
              <div className="mt-3 flex flex-wrap gap-1">
                {question.expectedTopics.map((t) => (
                  <Badge key={t} variant="outline" className="text-xs opacity-50">
                    {t}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>

      {/* User Response Area */}
      {(phase === "listening" || phase === "reviewing") && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="glass-card">
            <CardContent className="p-5 space-y-3">
              <div className="flex items-center gap-3">
                <div className={`rounded-full p-2 ${isListening ? "bg-destructive animate-pulse" : "bg-secondary"}`}>
                  <User className="h-5 w-5 text-foreground" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-foreground text-sm">Your Answer</p>
                  <p className="text-xs text-muted-foreground">
                    {isListening ? "Listening... speak now" : "Click the microphone or type your answer"}
                  </p>
                </div>
                <Button
                  variant={isListening ? "destructive" : "outline"}
                  size="icon"
                  onClick={toggleListening}
                  disabled={phase === "reviewing"}
                >
                  {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </Button>
              </div>

              <Textarea
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Your transcribed answer will appear here, or type manually..."
                rows={4}
                className="text-sm"
              />

              <div className="flex gap-2 justify-end">
                <Button variant="ghost" size="sm" onClick={skipQuestion}>
                  <SkipForward className="mr-1 h-3.5 w-3.5" />
                  {currentQ < questions.length - 1 ? "Skip" : "Skip & Finish"}
                </Button>
                <Button variant="glow" size="sm" onClick={submitAnswer}>
                  <Send className="mr-1 h-3.5 w-3.5" />
                  {currentQ < questions.length - 1 ? "Submit & Next" : "Submit & Finish"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
