import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { MockDataProvider } from "@/contexts/MockDataContext";
import { InterviewProvider } from "@/contexts/InterviewContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ResumeUpload from "./pages/ResumeUpload";
import QuizGenerate from "./pages/QuizGenerate";
import QuizAttempt from "./pages/QuizAttempt";
import QuizResults from "./pages/QuizResults";
import Analytics from "./pages/Analytics";
import InterviewHub from "./pages/InterviewHub";
import CodingRound from "./pages/CodingRound";
import InterviewRoundPage from "./pages/InterviewRoundPage";
import InterviewResults from "./pages/InterviewResults";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <MockDataProvider>
          <InterviewProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/upload-resume" element={<ResumeUpload />} />
                <Route path="/quiz/generate" element={<QuizGenerate />} />
                <Route path="/quiz/attempt" element={<QuizAttempt />} />
                <Route path="/quiz/results" element={<QuizResults />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/interview" element={<InterviewHub />} />
                <Route path="/interview/coding" element={<CodingRound />} />
                <Route path="/interview/technical" element={<InterviewRoundPage type="technical" />} />
                <Route path="/interview/manager" element={<InterviewRoundPage type="manager" />} />
                <Route path="/interview/hr" element={<InterviewRoundPage type="hr" />} />
                <Route path="/interview/results" element={<InterviewResults />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </InterviewProvider>
        </MockDataProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
