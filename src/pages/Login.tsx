import React, { useState } from 'react';
import { useSecurity } from '../context/SecurityContext';
import { Shield, Key, User as UserIcon, Lock, Activity, Cpu } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export const Login: React.FC = () => {
  const { login } = useSecurity();
  const [username, setUsername] = useState('admin@quantumshield.ai');
  const [password, setPassword] = useState('••••••••••••');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      setError('Please input your analyst credential ID.');
      return;
    }
    setLoading(true);
    // Simulate premium authorization check
    setTimeout(() => {
      login(username.split('@')[0]);
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center p-4 relative overflow-hidden">
      {/* Dynamic glowing background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-brand-critical/5 blur-[120px] pointer-events-none" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 matrix-bg opacity-15 pointer-events-none" />

      <div className="max-w-5xl w-full grid md:grid-cols-12 gap-8 z-10">
        {/* Left Side: Authentication Console */}
        <div className="md:col-span-5 flex flex-col justify-center w-full max-w-md mx-auto md:max-w-none md:mx-0">
          <div className="mb-6 flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 border border-brand-primary/40 flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.25)]">
              <Shield className="text-brand-primary fill-brand-primary/15" size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-white tracking-widest leading-none font-mono">
                QUANTUM<span className="text-brand-primary">SHIELD</span>
              </h1>
              <span className="text-[10px] tracking-widest text-slate-500 font-mono block mt-1 uppercase">
                AI Cyber Security Command
              </span>
            </div>
          </div>

          <Card className="glass-panel p-8 border-brand-border">
            <h2 className="text-xl font-bold text-white mb-1">SOC GATEWAY</h2>
            <p className="text-xs text-slate-400 mb-6">Enter authorized credentials to link terminal to main bank mainframe.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-brand-critical/10 border border-brand-critical/30 rounded-xl text-xs text-brand-critical font-mono">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5 font-semibold">
                  ANALYST EMAIL IDENTIFIER
                </label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-slate-900/60 border border-brand-border focus:border-brand-primary/60 outline-none rounded-xl py-2 pl-10 pr-4 text-xs font-mono text-slate-300 transition-colors"
                    placeholder="analyst@quantumshield.ai"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5 font-semibold">
                  SECURITY PASSPHRASE
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-900/60 border border-brand-border focus:border-brand-primary/60 outline-none rounded-xl py-2 pl-10 pr-4 text-xs font-mono text-slate-300 transition-colors"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded border-slate-700 bg-slate-900 text-brand-primary focus:ring-0" />
                  MFA Token Sync
                </label>
                <a href="#reset" className="hover:text-white transition-colors">Emergency Offline Bypass?</a>
              </div>

              <Button
                type="submit"
                className="w-full py-2.5 mt-4 rounded-xl flex items-center justify-center gap-2"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>AUTHENTICATING NODE...</span>
                  </>
                ) : (
                  <>
                    <Key size={14} />
                    <span>SECURE TERMINAL LOGIN</span>
                  </>
                )}
              </Button>
            </form>
          </Card>

          {/* Compliance notice */}
          <div className="mt-6 text-[10px] font-mono text-slate-600 text-center leading-relaxed">
            SYSTEM SUBJECT TO MONITORING under Federal Banking Regulations. All logins logged with IP, MAC, & Biometric telemetry tags.
          </div>
        </div>

        {/* Right Side: Animated Cyber Defense Core */}
        <div className="hidden md:flex md:col-span-7 flex-col justify-center items-center pl-8">
          <div className="relative w-full aspect-square max-w-[420px] flex items-center justify-center">
            {/* Spinning Radar Sweeper */}
            <div className="absolute inset-0 rounded-full border border-brand-primary/10 animate-pulse bg-brand-primary/5" />
            <div className="absolute inset-12 rounded-full border border-brand-primary/15" />
            <div className="absolute inset-28 rounded-full border border-brand-primary/20" />

            {/* Glowing animated scanner lines */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
              {/* Outer Orbitals */}
              <circle cx="50" cy="50" r="46" fill="none" stroke="#2563EB" strokeWidth="0.5" strokeDasharray="3 4" className="opacity-40" />
              <circle cx="50" cy="50" r="38" fill="none" stroke="#2563EB" strokeWidth="0.75" strokeDasharray="10 8" className="opacity-30" />
              
              {/* Axis Line indicators */}
              <line x1="5" y1="50" x2="95" y2="50" stroke="rgba(37, 99, 235, 0.1)" strokeWidth="0.5" />
              <line x1="50" y1="5" x2="50" y2="95" stroke="rgba(37, 99, 235, 0.1)" strokeWidth="0.5" />

              {/* Pulsing Core */}
              <circle cx="50" cy="50" r="16" fill="none" stroke="#2563EB" strokeWidth="1" className="opacity-60 animate-pulse" />
              <circle cx="50" cy="50" r="8" fill="#2563EB" className="opacity-20" />

              {/* Moving data packets */}
              <circle cx="50" cy="50" r="38" fill="none">
                <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="20s" repeatCount="indefinite" />
              </circle>
              
              {/* Animated scanning beam */}
              <path d="M 50 50 L 85 20 A 46 46 0 0 1 96 50 Z" fill="url(#login-radar-sweep)" className="opacity-30">
                <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="5s" repeatCount="indefinite" />
              </path>

              <defs>
                <linearGradient id="login-radar-sweep" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>

            {/* Float HUD Indicators */}
            <div className="absolute top-1/3 left-1/4 flex items-center gap-1.5 bg-slate-900/90 border border-slate-700 px-2 py-0.5 rounded text-[9px] font-mono text-brand-success shadow-lg">
              <Activity size={10} className="animate-pulse" />
              THREAT INTEL: CALIBRATED
            </div>

            <div className="absolute bottom-1/4 right-12 flex items-center gap-1.5 bg-slate-900/90 border border-slate-700 px-2 py-0.5 rounded text-[9px] font-mono text-brand-primary shadow-lg">
              <Cpu size={10} />
              AI CORE: SHIELD ACTIVE
            </div>
          </div>

          <div className="text-center mt-6">
            <h3 className="text-lg font-bold text-white tracking-wide">
              "Securing the Future of Banking"
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mt-2 leading-relaxed">
              QuantumShield AI operates live heuristic scans, deep packet isolation, and wire validation checkpoints, safeguarding billions in assets.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
