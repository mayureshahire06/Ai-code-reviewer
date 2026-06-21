import React, { useState, useEffect } from "react";
import { Shield, Github, Chrome, Mail, Lock, ArrowRight, Zap, CheckCircle2 } from "lucide-react";
import { Session } from "../types";

interface AuthScreenProps {
  onAuthSuccess: (user: Session["user"]) => void;
}

export default function AuthScreen({ onAuthSuccess }: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [agree, setAgree] = useState(true);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Hook up event listener for the oauth popup success messages!
  useEffect(() => {
    const handleAuthMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === "AUTH_SUCCESS") {
        const user = event.data.user;
        onAuthSuccess(user);
      }
    };

    window.addEventListener("message", handleAuthMessage);
    return () => window.removeEventListener("message", handleAuthMessage);
  }, [onAuthSuccess]);

  const handleOAuth = (provider: "github" | "google") => {
    // Open standard oauth dialog popup
    const width = 500;
    const height = 600;
    const left = window.screen.width / 2 - width / 2;
    const top = window.screen.height / 2 - height / 2;
    window.open(`/auth/${provider}`, `Authorize_${provider}`, `width=${width},height=${height},top=${top},left=${left}`);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setFeedback("Please fill out all credentials.");
      return;
    }
    if (!isLogin && !name) {
      setFeedback("Please tell us your name first.");
      return;
    }
    if (!isLogin && !agree) {
      setFeedback("You must accept terms of dynamic container usage.");
      return;
    }

    setLoading(true);
    setFeedback(null);

    setTimeout(() => {
      setLoading(false);
      onAuthSuccess({
        email,
        name: isLogin ? email.split("@")[0] : name,
        provider: "email",
        avatarUrl: `https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&h=100&fit=crop`
      });
    }, 1200);
  };

  return (
    <div className="min-h-[85vh] flex flex-col lg:flex-row border-4 border-black bg-stone-100 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] animate-fade-in my-4 overflow-hidden">
      {/* Visual Bauhaus Hero Banner side */}
      <div className="lg:w-1/2 bg-black text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
        {/* Abstract structural designs */}
        <div className="absolute right-[-40px] top-[-40px] w-64 h-64 bg-red-500 rounded-none transform rotate-12 opacity-80 pointer-events-none mix-blend-multiply"></div>
        <div className="absolute left-[-20px] bottom-[-20px] w-72 h-36 bg-yellow-400 rounded-none transform -rotate-12 opacity-90 pointer-events-none mix-blend-multiply"></div>

        <div className="relative z-10 flex items-center gap-2.5">
          <div className="w-10 h-10 bg-yellow-300 border-3 border-black text-black flex items-center justify-center font-black">
            <Shield className="w-5 h-5 fill-current" />
          </div>
          <span className="font-extrabold text-lg tracking-tight uppercase">SHIELD CLIENT ACCESS</span>
        </div>

        <div className="relative z-10 my-16 space-y-6">
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight uppercase font-sans">
            Build Better <br />
            <span className="text-yellow-300 underline decoration-red-500 decoration-8 underline-offset-4">
              Secure Code.
            </span>
          </h1>
          <p className="text-gray-300 font-semibold text-sm max-w-md leading-relaxed">
            Shield AI continuously tests full-stack containers, analyzes security parameters, and issues interactive Gemini diff rules automatically.
          </p>

          <div className="space-y-3 pt-4">
            <div className="flex items-center gap-2.5 text-xs font-mono font-bold">
              <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 stroke-[3]" /> Real-time code synchronization
            </div>
            <div className="flex items-center gap-2.5 text-xs font-mono font-bold">
              <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 stroke-[3]" /> Secure OAuth integrations
            </div>
            <div className="flex items-center gap-2.5 text-xs font-mono font-bold">
              <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 stroke-[3]" /> Multi-language scanner AST rules
            </div>
          </div>
        </div>

        <div className="relative z-10 text-[10px] uppercase font-mono text-gray-400 tracking-wider font-bold">
          System Node Version: 2.4.0-Live Build
        </div>
      </div>

      {/* Action form side */}
      <div className="lg:w-1/2 bg-white p-8 sm:p-12 flex flex-col justify-center border-t-4 lg:border-t-0 lg:border-l-4 border-black">
        <div className="max-w-md mx-auto w-full space-y-6">
          <div className="space-y-2 text-center sm:text-left">
            <h2 className="text-3xl font-black uppercase tracking-tight">
              {isLogin ? "Sign In to Console" : "Create Developer Account"}
            </h2>
            <p className="text-gray-500 text-sm font-semibold">
              {isLogin ? "Welcome back! Access your secure repository dashboard." : "Set up your container credentials in under 60 seconds."}
            </p>
          </div>

          {/* Social login buttons row */}
          <div className="grid grid-cols-2 gap-4">
            <button
              id="btn-oauth-github"
              onClick={() => handleOAuth("github")}
              className="py-3 bg-neutral-900 text-white border-3 border-black font-black uppercase text-xs tracking-wider shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Github className="w-4.5 h-4.5 fill-current" />
              GitHub Auth
            </button>

            <button
              id="btn-oauth-google"
              onClick={() => handleOAuth("google")}
              className="py-3 bg-amber-50 text-black hover:bg-neutral-50 border-3 border-black font-black uppercase text-xs tracking-wider shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Chrome className="w-4.5 h-4.5" />
              Google Auth
            </button>
          </div>

          <div className="flex items-center my-4 font-mono text-[10px] text-gray-400 uppercase font-black before:content-[''] before:flex-1 before:border-b-2 before:border-gray-200 before:mr-3 after:content-[''] after:flex-1 after:border-b-2 after:border-gray-200 after:ml-3">
            Or Use Client Credentials
          </div>

          {/* Feedback Alerter */}
          {feedback && (
            <div className="bg-red-50 border-3 border-red-500 p-3 text-xs font-bold text-red-700 flex items-center gap-1.5 uppercase">
              <Zap className="w-4 h-4 text-red-500" /> {feedback}
            </div>
          )}

          {/* Classic Form Submission */}
          <form onSubmit={handleFormSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-black text-gray-500">Work Full Name</label>
                <div className="relative">
                  <input
                    id="auth-input-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-3 pr-4 py-2.5 border-3 border-black font-semibold text-sm bg-neutral-50 focus:bg-white focus:outline-none transition-all focus:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                    placeholder="Mayuresh Ahire"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase font-black text-gray-500">Developer Email</label>
              <div className="relative">
                <span className="absolute left-3.5 top-3.5 text-gray-400">
                  <Mail className="w-4.5 h-4.5" />
                </span>
                <input
                  id="auth-input-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border-3 border-black font-semibold text-sm bg-neutral-50 focus:bg-white focus:outline-none transition-all focus:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                  placeholder="ahiremayuresh5@gmail.com"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase font-black text-gray-500">Console Security Pin</label>
              <div className="relative">
                <span className="absolute left-3.5 top-3.5 text-gray-400">
                  <Lock className="w-4.5 h-4.5" />
                </span>
                <input
                  id="auth-input-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border-3 border-black font-semibold text-sm bg-neutral-50 focus:bg-white focus:outline-none transition-all focus:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] animate-inputs"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {!isLogin && (
              <label className="flex items-start gap-2.5 text-xs font-semibold text-slate-600 tracking-tight leading-normal mt-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={agree}
                  onChange={(e) => setAgree(e.target.checked)}
                  className="w-4.5 h-4.5 border-2 border-black accent-black cursor-pointer bg-white mt-0.5 flex-shrink-0"
                />
                <span>
                  I authorize AI Studio to provision automatic cloud docker logs and link local secure cookie states.
                </span>
              </label>
            )}

            <button
              id="btn-auth-submit"
              type="submit"
              disabled={loading}
              className={`w-full py-3.5 bg-yellow-300 hover:bg-yellow-400 border-3 border-black text-sm font-black tracking-wider uppercase shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all flex items-center justify-center gap-2 mt-4 cursor-pointer`}
            >
              {loading ? (
                <span>CREATING CONTAINER SESSION...</span>
              ) : (
                <>
                  {isLogin ? "AUTHENTICATE CONSOLE" : "CONFIRM CLIENT DEPLOY"}
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </>
              )}
            </button>
          </form>

          <div className="text-center font-mono text-xs">
            <button
              id="btn-switch-auth-mode"
              onClick={() => {
                setIsLogin(!isLogin);
                setFeedback(null);
              }}
              className="underline hover:text-black font-bold text-gray-400 uppercase tracking-tighter cursor-pointer"
            >
              {isLogin ? "No account? Sign Up Container" : "Already registered? Sign In"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
