import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockDashboardData } from "@/lib/mock-data";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar,
} from "recharts";
import { motion } from "framer-motion";

export default function Analytics() {
  const data = mockDashboardData;

  const topicPerformance = data.quizHistory.map((q) => ({
    topic: q.topic,
    score: q.score,
  }));

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground">Track your progress over time</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Score History */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-base">Score History</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={data.scoreHistory}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 13% 20%)" />
                    <XAxis dataKey="date" stroke="hsl(215 15% 55%)" fontSize={12} />
                    <YAxis stroke="hsl(215 15% 55%)" fontSize={12} domain={[0, 100]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(222 18% 11%)",
                        border: "1px solid hsl(222 13% 20%)",
                        borderRadius: "8px",
                        color: "hsl(210 20% 92%)",
                      }}
                    />
                    <Line type="monotone" dataKey="score" stroke="hsl(173 58% 39%)" strokeWidth={2} dot={{ fill: "hsl(173 58% 39%)" }} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Topic Performance */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-base">Topic Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={topicPerformance}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 13% 20%)" />
                    <XAxis dataKey="topic" stroke="hsl(215 15% 55%)" fontSize={12} />
                    <YAxis stroke="hsl(215 15% 55%)" fontSize={12} domain={[0, 100]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(222 18% 11%)",
                        border: "1px solid hsl(222 13% 20%)",
                        borderRadius: "8px",
                        color: "hsl(210 20% 92%)",
                      }}
                    />
                    <Bar dataKey="score" fill="hsl(38 92% 50%)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* History Tables */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-base">Past Quiz Attempts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border text-muted-foreground">
                        <th className="text-left py-2 font-medium">Date</th>
                        <th className="text-left py-2 font-medium">Topic</th>
                        <th className="text-right py-2 font-medium">Score</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.quizHistory.map((q, i) => (
                        <tr key={i} className="border-b border-border/50">
                          <td className="py-2 text-muted-foreground">{q.date}</td>
                          <td className="py-2 text-foreground">{q.topic}</td>
                          <td className={`py-2 text-right font-mono font-bold ${q.score >= 80 ? "text-score-high" : q.score >= 50 ? "text-score-medium" : "text-score-low"}`}>
                            {q.score}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-base">Resume Score History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border text-muted-foreground">
                        <th className="text-left py-2 font-medium">Date</th>
                        <th className="text-right py-2 font-medium">Score</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.scoreHistory.map((s, i) => (
                        <tr key={i} className="border-b border-border/50">
                          <td className="py-2 text-muted-foreground">{s.date}</td>
                          <td className={`py-2 text-right font-mono font-bold ${s.score >= 80 ? "text-score-high" : s.score >= 50 ? "text-score-medium" : "text-score-low"}`}>
                            {s.score}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}
