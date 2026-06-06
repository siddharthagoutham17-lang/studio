
"use client";

import { useState } from "react";
import { analyzeThreatsAndSuggestMitigation } from "@/ai/flows/analyze-threats-and-suggest-mitigation";
import { mockLogs } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { BrainCircuit, Loader2, ShieldCheck, AlertTriangle, Lightbulb } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export default function AnalysisPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ riskScore: number; mitigationAdvice: string } | null>(null);

  const runAnalysis = async () => {
    setLoading(true);
    try {
      const patterns = [
        "Multiple failed login attempts from IP 45.12.33.190",
        "Successful login immediately followed by large data transfer",
        "Connection attempt from a known TOR exit node"
      ];
      
      const logsForAi = mockLogs.map(l => ({
        id: l.id,
        username: l.username,
        eventType: l.eventType,
        ipAddress: l.ipAddress,
        status: l.status.toLowerCase() as any,
        timestamp: l.timestamp
      }));

      const output = await analyzeThreatsAndSuggestMitigation({
        securityLogs: logsForAi,
        suspiciousActivityPatterns: patterns
      });
      
      setResult(output);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold font-headline flex items-center gap-3">
          <BrainCircuit className="text-accent" /> AI Threat Assessment
        </h2>
        <p className="text-muted-foreground">Cognitive reasoning engine analyzing patterns across logs and activity.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 security-glass h-fit">
          <CardHeader>
            <CardTitle>Trigger Analysis</CardTitle>
            <CardDescription>Initiate a full-spectrum security scan using the latest log data.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-secondary/30 rounded-lg border border-white/5 text-sm space-y-2">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Data Sample Size</span>
                <span>{mockLogs.length} Records</span>
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Knowledge Base</span>
                <span>Security v2.4</span>
              </div>
            </div>
            <Button 
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90 pulse-glow"
              onClick={runAnalysis}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Reasoning...
                </>
              ) : (
                <>
                  <BrainCircuit className="w-4 h-4 mr-2" />
                  Run AI Assessment
                </>
              )}
            </Button>
          </CardContent>
          <CardFooter>
            <p className="text-[10px] text-center w-full text-muted-foreground">Powered by Gemini AI and SentryPulse Inference Engines</p>
          </CardFooter>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          {!result && !loading && (
            <div className="flex flex-col items-center justify-center h-[400px] border border-dashed rounded-xl border-white/10 text-muted-foreground">
              <BrainCircuit className="w-12 h-12 mb-4 opacity-20" />
              <p>No analysis results to display. Click 'Run AI Assessment' to start.</p>
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center h-[400px] bg-secondary/10 rounded-xl border border-white/5">
              <div className="relative">
                 <BrainCircuit className="w-16 h-16 text-accent animate-pulse" />
                 <div className="absolute inset-0 bg-accent/20 blur-xl rounded-full" />
              </div>
              <h3 className="text-xl font-headline mt-6 font-bold">Analyzing Threat Patterns</h3>
              <p className="text-sm text-muted-foreground mt-2">Correlating distributed logs and identifying anomalies...</p>
            </div>
          )}

          {result && !loading && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Card className="security-glass border-white/5 overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-primary/20 to-transparent">
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Risk Probability Matrix</CardTitle>
                      <CardDescription>Numerical evaluation of current environmental risk.</CardDescription>
                    </div>
                    <Badge className={cn(
                      "text-xl py-1 px-4",
                      result.riskScore > 70 ? "bg-destructive" : result.riskScore > 40 ? "bg-amber-500" : "bg-emerald-500"
                    )}>
                      {result.riskScore}/100
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <Progress value={result.riskScore} className="h-4 flex-1" />
                    </div>
                    <div className="flex gap-8 justify-center border-t border-white/5 pt-4">
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Severity</p>
                        <p className="font-bold text-sm">{result.riskScore > 70 ? "Critical" : result.riskScore > 40 ? "Warning" : "Secure"}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Confidence</p>
                        <p className="font-bold text-sm">94.8%</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Pattern Match</p>
                        <p className="font-bold text-sm">Heuristic</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="security-glass border-white/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="text-amber-500 w-5 h-5" /> Mitigation Advisory
                  </CardTitle>
                </CardHeader>
                <CardContent>
                   <div className="prose prose-invert max-w-none text-muted-foreground">
                      <p className="whitespace-pre-wrap leading-relaxed">{result.mitigationAdvice}</p>
                   </div>
                </CardContent>
                <CardFooter className="bg-secondary/20 flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">Apply Auto-Rules</Button>
                  <Button variant="outline" size="sm" className="flex-1 text-accent border-accent/40">Create Incident</Button>
                </CardFooter>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
