import { useState } from "react";
import { useLocation } from "wouter";
import { Lock, Eye, EyeOff, Linkedin } from "lucide-react";
import { SiGoogle } from "react-icons/si";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  role: "investor" | "founder";
}

export default function LoginModal({ isOpen, onClose, role }: LoginModalProps) {
  const [, setLocation] = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    localStorage.setItem("platform_role", role);
    onClose();
    setLocation("/dashboard");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="p-0 border-border bg-card overflow-hidden max-w-4xl sm:rounded-2xl w-[95vw] sm:w-full" data-testid="modal-login">
        <div className="grid md:grid-cols-2">
          {/* Left Panel - Hidden on mobile */}
          <div className="hidden md:flex flex-col justify-between p-10 bg-gradient-to-br from-background to-card border-r border-border relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
            
            <div className="relative z-10">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-6">
                <Lock className="w-6 h-6 text-primary" />
              </div>
              <DialogTitle className="text-3xl font-bold leading-tight mb-4 text-foreground">
                Join a private network of 2,000+ verified investors and verified founders.
              </DialogTitle>
              <DialogDescription className="text-muted-foreground text-lg">
                Exclusive access. Institutional grade diligence.
              </DialogDescription>
            </div>

            <div className="relative z-10 grid grid-cols-2 gap-6 mt-12">
              <div>
                <p className="text-3xl font-bold text-foreground">847</p>
                <p className="text-sm font-medium text-muted-foreground mt-1">Deals Funded</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">$2.4B</p>
                <p className="text-sm font-medium text-muted-foreground mt-1">Deployed</p>
              </div>
            </div>
          </div>

          {/* Right Panel - Form */}
          <div className="p-6 sm:p-10 flex flex-col justify-center">
            <div className="md:hidden mb-6">
              <h2 className="text-2xl font-bold">Get Started</h2>
              <p className="text-muted-foreground text-sm mt-1">Join our exclusive private network.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="name@company.com" 
                  className="bg-background/50 h-11"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  data-testid="input-email"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input 
                    id="password" 
                    type={showPassword ? "text" : "password"} 
                    placeholder="••••••••" 
                    className="bg-background/50 h-11 pr-10"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    data-testid="input-password"
                  />
                  <button 
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <Button type="submit" className="w-full h-11" data-testid="button-submit-login">
                Continue
              </Button>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                </div>
              </div>

              <div className="space-y-3">
                <Button 
                  type="button" 
                  variant="outline" 
                  className="w-full h-11 bg-background hover:bg-background/80 border-border"
                  onClick={() => handleLogin()}
                  data-testid="button-oauth-google"
                >
                  <SiGoogle className="w-4 h-4 mr-2" />
                  Continue with Google
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  className="w-full h-11 bg-background hover:bg-background/80 border-border"
                  onClick={() => handleLogin()}
                  data-testid="button-oauth-linkedin"
                >
                  <Linkedin className="w-4 h-4 mr-2 text-[#0A66C2]" />
                  Continue with LinkedIn
                </Button>
              </div>
            </form>

            <div className="mt-8 pt-6 border-t border-border" data-testid="text-role-notice">
              <p className="text-xs text-center text-muted-foreground leading-relaxed">
                {role === "investor" 
                  ? "Free trial available for 30 days. Full access requires Pro subscription ($299/mo)."
                  : "Free forever. Your profile is hidden until you complete verification (ID + Revenue Proof)."
                }
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
