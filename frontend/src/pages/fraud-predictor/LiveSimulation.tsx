import React, { useState, useEffect, useRef } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Play, Pause, RotateCcw, ShieldCheck, AlertTriangle, Activity, Terminal } from 'lucide-react';
import { useSecurity } from '../../context/SecurityContext';

interface SimLog {
  time: string;
  type: 'INFO' | 'WARN' | 'ALERT' | 'TXN' | 'ML' | 'ACTION' | 'LOGIN';
  message: string;
}

export const LiveSimulation: React.FC = () => {
  const { addAlert, addNotification } = useSecurity();
  const [isPlaying, setIsPlaying] = useState(false);
  const [logs, setLogs] = useState<SimLog[]>([]);
  const [currentRisk, setCurrentRisk] = useState<number | null>(null);
  const [activeStep, setActiveStep] = useState<number>(-1);
  const [status, setStatus] = useState<'IDLE' | 'SAFE' | 'FRAUD'>('IDLE');
  const logsEndRef = useRef<HTMLDivElement>(null);
  
  // Ref to hold the current running simulation interval/timeout to allow pausing
  const simTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const addLog = (type: SimLog['type'], message: string) => {
    const time = new Date().toLocaleTimeString('en-US', { hour12: false });
    setLogs(prev => [...prev, { time, type, message }]);
  };

  const scrollToBottom = () => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [logs]);

  const clearSimulation = () => {
    if (simTimeoutRef.current) clearTimeout(simTimeoutRef.current);
    setIsPlaying(false);
    setLogs([]);
    setCurrentRisk(null);
    setActiveStep(-1);
    setStatus('IDLE');
  };

  const pauseSimulation = () => {
    if (simTimeoutRef.current) clearTimeout(simTimeoutRef.current);
    setIsPlaying(false);
    addLog('INFO', 'Simulation paused by user');
  };

  const runSimulation = async (profile: 'normal' | 'fraud') => {
    if (isPlaying) return;
    clearSimulation();
    setIsPlaying(true);
    addLog('INFO', `Starting ${profile.toUpperCase()} profile simulation...`);

    try {
      const res = await fetch('/api/simulate-attack', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile })
      });
      const data = await res.json();
      
      if (!res.ok) {
        addLog('WARN', 'API Error: ' + (data.error || 'Unknown error'));
        setIsPlaying(false);
        return;
      }

      // Step-by-step staggered animation
      const steps = [
        () => {
          setActiveStep(1);
          addLog('LOGIN', `User ${data.login.user_id} logged in`);
        },
        () => {
          setActiveStep(2);
          if (data.login.is_vpn) {
            addLog('WARN', 'VPN tunnel detected — flagged');
          } else {
            addLog('INFO', 'No VPN detected — standard routing');
          }
        },
        () => {
          setActiveStep(3);
          if (data.login.is_new_device) {
            addLog('WARN', 'New device — unrecognized fingerprint');
          } else {
            addLog('INFO', 'Known device recognized');
          }
          if (data.login.failed_logins > 0) {
            addLog('WARN', `${data.login.failed_logins} failed login attempts in last 30 min`);
          }
        },
        () => {
          setActiveStep(4);
          addLog('TXN', `Transaction ₹${data.transaction.amount.toLocaleString()} ${data.transaction.transaction_type} initiated`);
          if (data.transaction.is_new_beneficiary) {
            addLog('WARN', 'Beneficiary is new/untrusted');
          }
        },
        () => {
          setActiveStep(5);
          setCurrentRisk(data.prediction.risk_score);
          if (data.prediction.status === 'Fraud') {
            addLog('ML', `Risk Score: ${data.prediction.risk_score}% — FRAUD DETECTED`);
            setStatus('FRAUD');
          } else {
            addLog('ML', `Risk Score: ${data.prediction.risk_score}% — TRANSACTION SAFE`);
            setStatus('SAFE');
          }
        },
        () => {
          setActiveStep(6);
          if (data.prediction.status === 'Fraud') {
             addLog('ACTION', 'Alert generated, wire blocked');
             addNotification(`FRAUD BLOCKED: User ${data.login.user_id} attempted ₹${data.transaction.amount}`);
             addAlert({
                id: `QS-SIM-${Math.floor(Math.random() * 1000)}`,
                user: data.login.user_id,
                account: 'SIMULATED-ACC',
                riskScore: data.prediction.risk_score,
                threat: 'Simulated Fraud Attack',
                location: 'Simulated Location',
                device: data.login.is_new_device ? 'New Device' : 'Known Device',
                time: 'Just now',
                status: 'Open',
                deviceFingerprint: 'DEV-SIM',
                beneficiary: 'SIMULATED-BEN',
                merchant: 'Simulation',
                ip: '192.168.x.x',
                amount: `₹${data.transaction.amount}`,
                reasonCards: [
                  data.login.is_vpn ? 'VPN Detected' : '',
                  data.login.is_new_device ? 'New Device' : '',
                  data.login.failed_logins > 3 ? 'Failed Logins' : ''
                ].filter(Boolean),
                aiConfidence: data.prediction.risk_score,
                latitude: 0,
                longitude: 0
             });
          } else {
             addLog('ACTION', 'Transaction processed successfully');
          }
          setIsPlaying(false);
        }
      ];

      let stepIndex = 0;
      const executeNextStep = () => {
        if (stepIndex < steps.length) {
          steps[stepIndex]();
          stepIndex++;
          simTimeoutRef.current = setTimeout(executeNextStep, 800 + Math.random() * 400); // 800-1200ms delay per step
        }
      };
      
      executeNextStep();

    } catch (e) {
      addLog('WARN', 'Failed to connect to backend simulation API');
      setIsPlaying(false);
    }
  };

  const getLogColor = (type: string) => {
    switch(type) {
      case 'INFO': return 'text-brand-success';
      case 'WARN': return 'text-brand-warning';
      case 'ALERT': return 'text-brand-critical';
      case 'TXN': return 'text-brand-primary';
      case 'ML': return 'text-purple-400';
      case 'ACTION': return 'text-white font-bold';
      case 'LOGIN': return 'text-slate-300';
      default: return 'text-slate-400';
    }
  };

  const circumference = 2 * Math.PI * 60; // r=60
  const getRiskColor = (score: number) => {
    if (score >= 80) return '#EF4444';
    if (score >= 60) return '#F59E0B';
    if (score >= 40) return '#3B82F6';
    return '#10B981';
  };

  return (
    <div className="space-y-6">
      
      {/* Control Panel */}
      <Card className="p-4 flex flex-wrap items-center justify-between gap-4 border border-brand-border">
        <div className="flex items-center gap-2">
          <Activity className="text-brand-primary animate-pulse" size={20} />
          <h3 className="text-sm font-bold font-mono text-white">SIMULATION CONTROLS</h3>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => runSimulation('normal')} disabled={isPlaying} className="bg-brand-success/20 text-brand-success border border-brand-success/40 hover:bg-brand-success hover:text-white font-mono text-xs">
            <Play size={14} className="mr-2"/> Simulate Normal
          </Button>
          <Button onClick={() => runSimulation('fraud')} disabled={isPlaying} className="bg-brand-critical/20 text-brand-critical border border-brand-critical/40 hover:bg-brand-critical hover:text-white font-mono text-xs">
            <Play size={14} className="mr-2"/> Simulate Attack
          </Button>
          <Button onClick={pauseSimulation} disabled={!isPlaying} variant="secondary" className="font-mono text-xs">
            <Pause size={14} className="mr-2"/> Pause
          </Button>
          <Button onClick={clearSimulation} variant="secondary" className="font-mono text-xs">
            <RotateCcw size={14} className="mr-2"/> Reset
          </Button>
        </div>
      </Card>

      <div className="grid md:grid-cols-12 gap-6">
        
        {/* Left: Terminal Log */}
        <div className="md:col-span-8">
          <Card className="p-0 overflow-hidden h-[450px] flex flex-col">
            <div className="bg-slate-900 border-b border-brand-border p-3 flex items-center gap-2">
              <Terminal size={14} className="text-slate-400"/>
              <span className="text-xs font-mono font-bold text-slate-400 tracking-wider">LIVE_EVENT_FEED</span>
              {isPlaying && <Badge type="success" className="ml-auto animate-pulse">Running</Badge>}
            </div>
            <div className="p-4 font-mono text-xs flex-1 overflow-y-auto space-y-2 bg-black/40">
              {logs.length === 0 && (
                <div className="text-slate-600 italic">Waiting for simulation to start...</div>
              )}
              {logs.map((log, i) => (
                <div key={i} className="flex gap-3">
                  <span className="text-slate-500 shrink-0">{log.time}</span>
                  <span className={`w-16 shrink-0 font-bold ${getLogColor(log.type)}`}>[{log.type}]</span>
                  <span className="text-slate-300 break-words">{log.message}</span>
                </div>
              ))}
              <div ref={logsEndRef} />
            </div>
          </Card>
        </div>

        {/* Right: Pipeline Visualizer */}
        <div className="md:col-span-4 space-y-4">
          <Card className="p-5 relative overflow-hidden">
             
             {/* Status Banner Background */}
             {status === 'FRAUD' && <div className="absolute inset-0 bg-brand-critical/10 animate-pulse-glow" />}
             {status === 'SAFE' && <div className="absolute inset-0 bg-brand-success/5" />}
             
             <h3 className="text-[10px] font-bold font-mono text-slate-400 tracking-wider mb-6 relative z-10">REAL-TIME PIPELINE</h3>
             
             <div className="relative z-10 space-y-4 font-mono text-xs">
                {['User Login', 'VPN Detection', 'Device Fingerprint', 'Transaction Init', 'ML Prediction', 'Alert Generation'].map((stepName, i) => {
                   const stepNum = i + 1;
                   const isActive = activeStep === stepNum;
                   const isDone = activeStep > stepNum;
                   
                   return (
                     <div key={stepNum} className="flex items-center gap-3">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] transition-all
                          ${isActive ? 'bg-brand-primary text-white shadow-[0_0_10px_rgba(37,99,235,0.8)]' : 
                            isDone ? 'bg-brand-success/20 text-brand-success border border-brand-success/40' : 
                            'bg-slate-800 text-slate-500'}
                        `}>
                          {isDone ? '✓' : stepNum}
                        </div>
                        <span className={`transition-colors ${isActive ? 'text-white font-bold' : isDone ? 'text-slate-300' : 'text-slate-600'}`}>
                          {stepName}
                        </span>
                     </div>
                   );
                })}
             </div>
          </Card>

          {/* Risk Gauge */}
          <Card className="p-6 flex flex-col items-center justify-center">
            <span className="text-[10px] font-bold text-slate-500 font-mono tracking-wider uppercase mb-4">
               ML RISK PREDICTION
            </span>
            <div className="relative w-40 h-40 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="80" cy="80" r="60" fill="none" stroke="rgba(51,65,85,0.3)" strokeWidth="10" />
                <circle
                  cx="80" cy="80" r="60" fill="none"
                  stroke={currentRisk !== null ? getRiskColor(currentRisk) : 'rgba(51,65,85,0.3)'}
                  strokeWidth="10"
                  strokeDasharray={circumference}
                  strokeDashoffset={currentRisk !== null ? circumference - (circumference * currentRisk) / 100 : circumference}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                  style={currentRisk !== null ? { filter: `drop-shadow(0 0 10px ${getRiskColor(currentRisk)}66)` } : {}}
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-4xl font-extrabold text-white font-mono">{currentRisk !== null ? currentRisk : '--'}</span>
                <span className="text-[9px] font-mono text-slate-400 uppercase">Risk / 100</span>
              </div>
            </div>
            
            {status !== 'IDLE' && (
              <div className={`mt-4 px-4 py-2 border rounded-xl flex items-center gap-2 font-mono text-xs font-bold w-full justify-center
                ${status === 'FRAUD' ? 'bg-brand-critical/20 text-brand-critical border-brand-critical/40 animate-pulse' : 'bg-brand-success/20 text-brand-success border-brand-success/40'}`}
              >
                {status === 'FRAUD' ? <AlertTriangle size={14}/> : <ShieldCheck size={14}/>}
                {status === 'FRAUD' ? 'FRAUD DETECTED' : 'SAFE TRANSACTION'}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};
