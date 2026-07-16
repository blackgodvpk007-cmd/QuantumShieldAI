import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield } from 'lucide-react';

interface CinematicIntroProps {
  onComplete: () => void;
}

// --- Particle Field Component ---
const ParticleField: React.FC = () => {
  const particles = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2.5 + 0.5,
    duration: Math.random() * 8 + 6,
    delay: Math.random() * 5,
    opacity: Math.random() * 0.4 + 0.1,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map(p => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-blue-400"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -30, 10, -20, 0],
            x: [0, 15, -10, 5, 0],
            opacity: [p.opacity, p.opacity * 2, p.opacity * 0.5, p.opacity * 1.5, p.opacity],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

// --- Animated Grid Background ---
const AnimatedGrid: React.FC = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <motion.div
      className="absolute inset-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.08 }}
      transition={{ duration: 2, delay: 0.5 }}
      style={{
        backgroundImage:
          'linear-gradient(rgba(37,99,235,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.3) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
      }}
    />
    {/* Perspective scan line */}
    <motion.div
      className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/40 to-transparent"
      initial={{ top: '0%' }}
      animate={{ top: ['0%', '100%', '0%'] }}
      transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
    />
  </div>
);

// --- Holographic Globe ---
const HolographicGlobe: React.FC = () => {
  const connectionLines = Array.from({ length: 12 }, (_, i) => {
    const angle1 = (Math.random() * 360) * (Math.PI / 180);
    const angle2 = (Math.random() * 360) * (Math.PI / 180);
    const r = 120;
    return {
      id: i,
      x1: 150 + Math.cos(angle1) * r * (0.6 + Math.random() * 0.4),
      y1: 150 + Math.sin(angle1) * r * (0.6 + Math.random() * 0.4),
      x2: 150 + Math.cos(angle2) * r * (0.6 + Math.random() * 0.4),
      y2: 150 + Math.sin(angle2) * r * (0.6 + Math.random() * 0.4),
      delay: i * 0.15,
    };
  });

  const nodePoints = Array.from({ length: 16 }, (_, i) => {
    const angle = (i / 16) * Math.PI * 2 + Math.random() * 0.3;
    const rr = 80 + Math.random() * 50;
    return {
      id: i,
      cx: 150 + Math.cos(angle) * rr,
      cy: 150 + Math.sin(angle) * rr,
      r: 1.5 + Math.random() * 2,
      delay: i * 0.1,
    };
  });

  return (
    <motion.div
      className="relative w-[300px] h-[300px]"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: 'easeOut' }}
    >
      <svg viewBox="0 0 300 300" className="w-full h-full">
        <defs>
          <radialGradient id="globe-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.15" />
            <stop offset="70%" stopColor="#2563EB" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
          </radialGradient>
          <filter id="intro-glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Globe background glow */}
        <circle cx="150" cy="150" r="130" fill="url(#globe-glow)" />

        {/* Outer ring */}
        <motion.circle
          cx="150" cy="150" r="120"
          fill="none" stroke="#2563EB" strokeWidth="0.8"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.5 }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
        />

        {/* Latitude / longitude arcs */}
        {[0.35, 0.55, 0.75, 0.95].map((s, i) => (
          <motion.ellipse
            key={`lat-${i}`}
            cx="150" cy="150"
            rx={120 * s} ry={120}
            fill="none" stroke="#2563EB" strokeWidth="0.4"
            strokeDasharray="4 6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.2 }}
            transition={{ delay: 0.3 + i * 0.15, duration: 0.8 }}
          />
        ))}
        {[0.4, 0.7, 1.0].map((s, i) => (
          <motion.ellipse
            key={`lon-${i}`}
            cx="150" cy="150"
            rx={120} ry={120 * s}
            fill="none" stroke="#2563EB" strokeWidth="0.4"
            strokeDasharray="3 5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.15 }}
            transition={{ delay: 0.5 + i * 0.15, duration: 0.8 }}
          />
        ))}

        {/* Connection lines between nodes */}
        {connectionLines.map(line => (
          <motion.line
            key={`conn-${line.id}`}
            x1={line.x1} y1={line.y1}
            x2={line.x2} y2={line.y2}
            stroke="#3B82F6" strokeWidth="0.6"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.35 }}
            transition={{ delay: 0.6 + line.delay, duration: 0.8, ease: 'easeOut' }}
          />
        ))}

        {/* Network node points */}
        {nodePoints.map(node => (
          <motion.circle
            key={`node-${node.id}`}
            cx={node.cx} cy={node.cy} r={node.r}
            fill="#60A5FA"
            filter="url(#intro-glow)"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 1, 0.6], scale: 1 }}
            transition={{ delay: 0.8 + node.delay, duration: 0.5 }}
          />
        ))}

        {/* Rotating scanner line */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '150px 150px' }}
        >
          <line x1="150" y1="150" x2="270" y2="150" stroke="#2563EB" strokeWidth="1" opacity="0.25" />
          <circle cx="270" cy="150" r="2" fill="#60A5FA" filter="url(#intro-glow)" />
        </motion.g>
      </svg>

      {/* Center pulse */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <div className="w-4 h-4 rounded-full bg-blue-500/30 animate-ping" />
        <div className="absolute w-2 h-2 rounded-full bg-blue-400" />
      </motion.div>
    </motion.div>
  );
};

// --- Loading Messages ---
const LOADING_MESSAGES = [
  'Loading Threat Intelligence Database...',
  'Loading Behaviour Analytics Engine...',
  'Loading AI Heuristic Core...',
  'Loading Security Modules...',
  'Connecting Secure Banking Network...',
  'Establishing Encrypted Tunnel...',
];

// ============================================================
// MAIN COMPONENT
// ============================================================
export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  // Phases: 0=black, 1=init text, 2=loading bar, 3=globe, 4=shield+logo, 5=established, 6=button
  const [phase, setPhase] = useState(0);
  const [loadingMsgIndex, setLoadingMsgIndex] = useState(0);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  const handleComplete = useCallback(() => {
    setExiting(true);
    setTimeout(onComplete, 900);
  }, [onComplete]);

  // Phase orchestration timeline
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(setTimeout(() => setPhase(1), 400));      // init text
    timers.push(setTimeout(() => setPhase(2), 2000));      // loading bar
    timers.push(setTimeout(() => setPhase(3), 4800));      // globe
    timers.push(setTimeout(() => setPhase(4), 6400));      // shield + logo
    timers.push(setTimeout(() => setPhase(5), 7800));      // established text
    timers.push(setTimeout(() => setPhase(6), 9000));      // enter button
    return () => timers.forEach(clearTimeout);
  }, []);

  // Loading message cycling
  useEffect(() => {
    if (phase !== 2) return;
    const interval = setInterval(() => {
      setLoadingMsgIndex(prev => {
        if (prev >= LOADING_MESSAGES.length - 1) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 450);
    return () => clearInterval(interval);
  }, [phase]);

  // Loading progress bar
  useEffect(() => {
    if (phase < 2) return;
    if (phase >= 3) { setLoadingProgress(100); return; }
    const interval = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 95) return prev;
        return prev + Math.random() * 8 + 2;
      });
    }, 120);
    return () => clearInterval(interval);
  }, [phase]);

  return (
    <AnimatePresence>
      {!exiting ? (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[100] bg-[#030712] flex items-center justify-center overflow-hidden"
          exit={{ opacity: 0, scale: 1.08, filter: 'blur(20px)' }}
          transition={{ duration: 0.85, ease: 'easeInOut' }}
        >
          {/* Ambient background layers */}
          <AnimatedGrid />
          {phase >= 1 && <ParticleField />}

          {/* Radial blue ambient glow */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase >= 2 ? 1 : 0 }}
            transition={{ duration: 2 }}
            style={{
              background: 'radial-gradient(ellipse at center, rgba(37,99,235,0.08) 0%, transparent 70%)',
            }}
          />

          {/* Corner vignette overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at center, transparent 50%, rgba(3,7,18,0.7) 100%)',
            }}
          />

          {/* ====== PHASE 1: Initialization Text ====== */}
          <AnimatePresence>
            {phase >= 1 && phase < 3 && (
              <motion.div
                className="absolute flex flex-col items-center justify-center z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6 }}
              >
                <motion.div
                  className="flex items-center gap-3 mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                >
                  {/* Blinking cursor style text */}
                  <span className="text-blue-400/80 font-mono text-sm tracking-[0.25em] uppercase">
                    Initializing QuantumShield AI
                  </span>
                  <motion.span
                    className="w-[2px] h-4 bg-blue-400"
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity }}
                  />
                </motion.div>

                {/* Loading bar */}
                {phase >= 2 && (
                  <motion.div
                    className="w-80 space-y-3"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    {/* Bar track */}
                    <div className="w-full h-[3px] bg-slate-800/80 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          width: `${loadingProgress}%`,
                          background: 'linear-gradient(90deg, #1D4ED8, #3B82F6, #60A5FA)',
                          boxShadow: '0 0 12px rgba(59,130,246,0.5)',
                        }}
                        transition={{ duration: 0.2 }}
                      />
                    </div>

                    {/* Message ticker */}
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={loadingMsgIndex}
                        className="text-[11px] font-mono text-slate-500 text-center tracking-wider"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25 }}
                      >
                        {LOADING_MESSAGES[loadingMsgIndex]}
                      </motion.p>
                    </AnimatePresence>

                    {/* Progress percentage */}
                    <p className="text-[10px] font-mono text-slate-600 text-center">
                      {Math.round(Math.min(loadingProgress, 100))}%
                    </p>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* ====== PHASE 3: Holographic Globe ====== */}
          <AnimatePresence>
            {phase >= 3 && phase < 5 && (
              <motion.div
                className="absolute z-10 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.7, filter: 'blur(10px)' }}
                transition={{ duration: 0.8 }}
              >
                <HolographicGlobe />
              </motion.div>
            )}
          </AnimatePresence>

          {/* ====== PHASE 4: Shield Icon + Logo Assembly ====== */}
          <AnimatePresence>
            {phase >= 4 && phase < 5 && (
              <motion.div
                className="absolute z-20 flex flex-col items-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                {/* Floating shield */}
                <motion.div
                  className="relative mb-6"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 12 }}
                >
                  <div className="w-20 h-20 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shadow-[0_0_40px_rgba(37,99,235,0.3)]">
                    <Shield className="text-blue-400 fill-blue-500/10" size={36} />
                  </div>
                  {/* Orbiting ring */}
                  <motion.div
                    className="absolute inset-[-12px] rounded-full border border-blue-500/20"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                  />
                </motion.div>

                {/* Logo text assembling */}
                <motion.div
                  className="text-center"
                  initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                >
                  <h1 className="text-3xl font-extrabold text-white tracking-[0.2em] font-mono">
                    QUANTUM<span className="text-blue-500">SHIELD</span>
                  </h1>
                  <p className="text-[10px] text-slate-500 font-mono tracking-[0.4em] mt-1 uppercase">
                    AI Cyber Security Platform
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ====== PHASE 5+6: Established + Enter Button ====== */}
          <AnimatePresence>
            {phase >= 5 && (
              <motion.div
                className="absolute z-20 flex flex-col items-center gap-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                {/* Shield icon (static, smaller) */}
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 100, damping: 14 }}
                >
                  <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shadow-[0_0_50px_rgba(37,99,235,0.25)]">
                    <Shield className="text-blue-400 fill-blue-500/10" size={28} />
                  </div>
                </motion.div>

                {/* Logo */}
                <motion.div
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.7 }}
                >
                  <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-[0.15em] font-mono">
                    QUANTUM<span className="text-blue-500">SHIELD</span> AI
                  </h1>
                </motion.div>

                {/* Status line */}
                <motion.div
                  className="flex items-center gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                >
                  <motion.div
                    className="w-2 h-2 rounded-full bg-emerald-400"
                    animate={{ boxShadow: ['0 0 0px rgba(52,211,153,0.4)', '0 0 12px rgba(52,211,153,0.8)', '0 0 0px rgba(52,211,153,0.4)'] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <span className="text-xs font-mono text-emerald-400/90 tracking-[0.2em] uppercase">
                    Secure Connection Established
                  </span>
                </motion.div>

                {/* Subtitle */}
                <motion.p
                  className="text-sm text-slate-400 font-light tracking-wider max-w-md text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                >
                  Protecting the Future of Banking
                </motion.p>

                {/* Enter Button */}
                {phase >= 6 && (
                  <motion.button
                    onClick={handleComplete}
                    className="group relative mt-4 cursor-pointer"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.7, type: 'spring' }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {/* Outer glow ring */}
                    <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-600/20 via-blue-500/30 to-blue-600/20 blur-md opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Button body */}
                    <div className="relative px-10 py-4 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-blue-500/30 group-hover:border-blue-400/60 transition-all duration-300 shadow-[0_0_30px_rgba(37,99,235,0.15)] group-hover:shadow-[0_0_50px_rgba(37,99,235,0.3)]">
                      <span className="text-sm font-mono font-bold text-white tracking-[0.25em] uppercase group-hover:text-blue-200 transition-colors">
                        Enter Command Center
                      </span>
                    </div>
                  </motion.button>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* ====== SKIP INTRO BUTTON ====== */}
          {phase >= 1 && phase < 6 && (
            <motion.button
              onClick={handleComplete}
              className="absolute bottom-8 right-8 z-30 text-[10px] font-mono text-slate-600 hover:text-slate-300 tracking-widest uppercase transition-colors cursor-pointer px-3 py-1.5 rounded-lg border border-transparent hover:border-slate-700/50 hover:bg-slate-900/30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
            >
              Skip Intro →
            </motion.button>
          )}

          {/* ====== BOTTOM DECORATIVE SYSTEM STATUS ====== */}
          {phase >= 2 && (
            <motion.div
              className="absolute bottom-8 left-8 z-20 flex items-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 0.5, duration: 1 }}
            >
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-[3px] bg-blue-500/60 rounded-full"
                    animate={{ height: [4, 12 + Math.random() * 8, 4] }}
                    transition={{ duration: 0.6 + Math.random() * 0.4, repeat: Infinity, delay: i * 0.1 }}
                  />
                ))}
              </div>
              <span className="text-[9px] font-mono text-slate-600 tracking-widest">
                QS-NODE-09 | TLS 1.3 | AES-256-GCM
              </span>
            </motion.div>
          )}
        </motion.div>
      ) : (
        /* Exit transition overlay */
        <motion.div
          key="exit"
          className="fixed inset-0 z-[100] bg-[#030712]"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
        />
      )}
    </AnimatePresence>
  );
};
