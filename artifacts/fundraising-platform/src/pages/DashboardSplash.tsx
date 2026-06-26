import { useEffect, useState } from "react";
import { PlayCircle, Shield, CreditCard, Video, CheckCircle2, ChevronRight, Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function DashboardSplash() {
  const [role, setRole] = useState<"investor" | "founder">("founder");

  useEffect(() => {
    const savedRole = localStorage.getItem("platform_role");
    if (savedRole === "investor") {
      setRole("investor");
    }
  }, []);

  if (role === "investor") {
    return (
      <div className="min-h-[100dvh] bg-[#0a1628] text-foreground p-4 md:p-8">
        <div className="max-w-5xl mx-auto pt-12">
          <div className="mb-12">
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4" data-testid="text-dashboard-heading">
              Watch 3 videos to qualify for Early Access next week.
            </h1>
            <p className="text-xl text-muted-foreground" data-testid="text-dashboard-subtext">
              Rate pitches to unlock 48-hour early access to all new startups.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="bg-card border-border overflow-hidden" data-testid={`card-video-${i}`}>
                <div className="aspect-video bg-muted relative flex items-center justify-center group cursor-pointer">
                  <PlayCircle className="w-12 h-12 text-primary opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                    <span className="text-xs font-medium">New Pitch</span>
                  </div>
                </div>
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg">Fintech Startup {i}</h3>
                      <p className="text-sm text-muted-foreground">Seed • $2.5M Target</p>
                    </div>
                  </div>
                  <Button variant="secondary" className="w-full" data-testid={`button-rate-${i}`}>
                    Rate Pitch
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Button size="lg" className="h-14 px-8 text-base rounded-full shadow-[0_0_30px_-5px_rgba(96,165,250,0.4)]" data-testid="button-start-watching">
              Start Watching
              <PlayCircle className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-[#0a1628] text-foreground p-4 md:p-8">
      <div className="max-w-4xl mx-auto pt-12">
        <div className="flex items-center gap-3 mb-8">
          <div className="px-3 py-1 bg-destructive/20 border border-destructive/30 text-destructive-foreground rounded-full text-xs font-bold tracking-wider flex items-center gap-1.5" data-testid="badge-status-hidden">
            <Lock className="w-3.5 h-3.5" />
            HIDDEN
          </div>
          <span className="text-sm text-muted-foreground font-medium">Profile invisible to investors</span>
        </div>

        <div className="mb-12">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 leading-tight" data-testid="text-dashboard-heading">
            Upload your pitch video and connect your bank account to become Verified.
          </h1>
          <p className="text-xl text-muted-foreground" data-testid="text-dashboard-subtext">
            You are currently Hidden from search. Complete 3 steps to go Live.
          </p>
        </div>

        <div className="space-y-4 mb-12">
          <div className="flex items-start gap-4 p-5 rounded-xl border border-border bg-card/50" data-testid="step-1">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0 border border-primary/30">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-1 flex items-center gap-2">
                Step 1/3: Verify Identity
                <span className="text-xs font-normal text-muted-foreground px-2 py-0.5 rounded bg-muted">Required</span>
              </h3>
              <p className="text-muted-foreground text-sm">Upload government ID and complete facial verification via Stripe Identity.</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground mt-2" />
          </div>

          <div className="flex items-start gap-4 p-5 rounded-xl border border-border bg-card/50 opacity-60" data-testid="step-2">
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
              <CreditCard className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-1">Step 2/3: Connect Revenue</h3>
              <p className="text-muted-foreground text-sm">Link Carta for cap table and Plaid for banking history.</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 rounded-xl border border-border bg-card/50 opacity-60" data-testid="step-3">
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
              <Video className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-1">Step 3/3: Upload Pitch Video</h3>
              <p className="text-muted-foreground text-sm">Upload a strictly 3-minute unfiltered pitch answering 5 standard questions.</p>
            </div>
          </div>
        </div>

        <div>
          <Button size="lg" className="h-14 px-8 text-base rounded-full shadow-[0_0_30px_-5px_rgba(96,165,250,0.4)]" data-testid="button-start-verification">
            Start Verification
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
