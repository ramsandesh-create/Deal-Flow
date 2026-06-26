import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import LoginModal from "@/components/LoginModal";

export default function Landing() {
  const [role, setRole] = useState<"investor" | "founder">("investor");
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-[100dvh] bg-gradient-to-br from-[#0a1628] to-[#1a365d] text-foreground relative overflow-hidden flex flex-col">
      {/* Subtle animated background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-[20%] left-[10%] w-2 h-2 bg-primary rounded-full animate-float" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-[60%] left-[80%] w-3 h-3 bg-primary rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-[80%] left-[30%] w-2 h-2 bg-primary rounded-full animate-float" style={{ animationDelay: '4s' }}></div>
        <div className="absolute top-[30%] left-[70%] w-1.5 h-1.5 bg-primary rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center relative z-10 px-4 py-16 md:px-8 text-center max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8">
            <Shield className="w-4 h-4" />
            <span data-testid="text-early-access-badge">Top 20% of active investors get 48-hour early access to new deals</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight" data-testid="text-hero-headline">
            Exclusive, Verified Deals. <br className="hidden md:block"/>
            <span className="text-primary">48 Hours Ahead of Everyone Else.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-hero-subheadline">
            The only platform where VCs pay to access bank-verified startups—and founders raise for free.
          </p>
        </motion.div>

        {/* Role Toggle */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-md mx-auto mb-12"
        >
          <div className="flex p-1 bg-card/50 backdrop-blur-md rounded-xl border border-border mb-6">
            <button
              data-testid="button-toggle-investor"
              onClick={() => setRole("investor")}
              className={`flex-1 py-3 px-4 rounded-lg font-medium text-sm transition-all ${
                role === "investor" 
                  ? "bg-primary text-primary-foreground shadow-sm" 
                  : "text-muted-foreground hover:text-foreground hover:bg-white/5"
              }`}
            >
              I'm an Investor
            </button>
            <button
              data-testid="button-toggle-founder"
              onClick={() => setRole("founder")}
              className={`flex-1 py-3 px-4 rounded-lg font-medium text-sm transition-all ${
                role === "founder" 
                  ? "bg-primary text-primary-foreground shadow-sm" 
                  : "text-muted-foreground hover:text-foreground hover:bg-white/5"
              }`}
            >
              I'm a Founder
            </button>
          </div>

          <div className="h-12 flex items-center justify-center text-sm md:text-base text-muted-foreground font-medium" data-testid="text-role-tagline">
            {role === "investor" ? (
              <p>Subscribe for $299/mo. Get first look at top-tier deals.</p>
            ) : (
              <p>Join free. Get seen by paying VCs. Complete verification to unlock visibility.</p>
            )}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <Button 
            size="lg" 
            className="h-14 px-8 text-base font-semibold group rounded-full shadow-[0_0_40px_-10px_rgba(96,165,250,0.5)] hover:shadow-[0_0_60px_-10px_rgba(96,165,250,0.7)] transition-all"
            onClick={() => setIsModalOpen(true)}
            data-testid="button-get-started"
          >
            Get Started
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="w-full pt-12 border-t border-border/50"
        >
          <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-6">Trusted by verified participants from</p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 opacity-70 grayscale">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-card/30" data-testid="badge-trust-yc">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">YC Alumni Network</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-card/30" data-testid="badge-trust-carta">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Carta Verified</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-card/30" data-testid="badge-trust-svb">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">SVB Connected</span>
            </div>
          </div>
        </motion.div>
      </main>

      <LoginModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        role={role} 
      />
    </div>
  );
}
