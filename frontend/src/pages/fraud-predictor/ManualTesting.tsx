import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import {
  Cpu, Zap, AlertTriangle, ShieldCheck, DollarSign,
  Smartphone, Wifi, LogIn, Users, CreditCard, Activity,
  Loader2, RotateCcw
} from 'lucide-react';

type TransactionType = 'IMPS' | 'NEFT' | 'RTGS' | 'UPI' | 'payment' | 'transfer' | 'wire';

interface PredictRequest {
  amount: number;
  is_new_device: 0 | 1;
  is_vpn: 0 | 1;
  failed_logins: number;
  is_new_beneficiary: 0 | 1;
  transaction_type: TransactionType;
}

interface PredictResponse {
  risk_score: number;
  status: 'Fraud' | 'Safe';
  error?: string;
}

// Use empty string to use the Vite proxy (proxied routes: /predict, /dashboard, /alerts)
const BACKEND_URL = '';

const TRANSACTION_TYPES: TransactionType[] = ['IMPS', 'NEFT', 'RTGS', 'UPI', 'payment', 'transfer', 'wire'];

const defaultForm: PredictRequest = {
  amount: 50000,
  is_new_device: 0,
  is_vpn: 0,
  failed_logins: 0,
  is_new_beneficiary: 0,
  transaction_type: 'NEFT',
};

export const ManualTesting: React.FC = () => {
  const [form, setForm] = useState<PredictRequest>(defaultForm);
  const [result, setResult] = useState<PredictResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const handleReset = () => {
    setForm(defaultForm);
    setResult(null);
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch(`${BACKEND_URL}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data: PredictResponse = await res.json();
      if (!res.ok) {
        setError(data.error || 'Server error. Check if the backend is running.');
      } else {
        setResult(data);
      }
    } catch (_) {
      setError('Cannot connect to backend. Make sure the Flask server is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (score: number) => {
    if (score >= 80) return '#EF4444';
    if (score >= 60) return '#F59E0B';
    if (score >= 40) return '#3B82F6';
    return '#10B981';
  };

  const getRiskLabel = (score: number) => {
    if (score >= 80) return 'CRITICAL RISK';
    if (score >= 60) return 'HIGH RISK';
    if (score >= 40) return 'MEDIUM RISK';
    return 'LOW RISK';
  };

  const getRiskBadge = (score: number): 'critical' | 'warning' | 'info' | 'success' => {
    if (score >= 80) return 'critical';
    if (score >= 60) return 'warning';
    if (score >= 40) return 'info';
    return 'success';
  };

  const circumference = 2 * Math.PI * 60; // r=60

  return (
    <div className="space-y-6">

      <div className="grid md:grid-cols-12 gap-6">
        {/* Left: Input Form */}
        <div className="md:col-span-7">
          <Card className="p-6">
            <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-5 font-mono flex items-center gap-2 border-b border-brand-border pb-3">
              <CreditCard size={14} className="text-brand-primary" />
              Transaction Parameters
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Amount */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase text-slate-500 font-semibold flex items-center gap-1.5">
                  <DollarSign size={11} />
                  Wire Amount (₹ / $)
                </label>
                <input
                  type="number"
                  min={1}
                  value={form.amount}
                  onChange={(e) => setForm(f => ({ ...f, amount: parseFloat(e.target.value) || 0 }))}
                  className="w-full bg-slate-900/60 border border-brand-border focus:border-brand-primary/60 outline-none rounded-xl py-2 px-4 text-xs font-mono text-slate-300 transition-colors"
                  placeholder="e.g. 150000"
                  required
                />
              </div>

              {/* Transaction Type */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase text-slate-500 font-semibold flex items-center gap-1.5">
                  <CreditCard size={11} />
                  Transaction Type
                </label>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                  {TRANSACTION_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setForm(f => ({ ...f, transaction_type: type }))}
                      className={`px-2 py-1.5 rounded-lg text-[10px] font-mono font-bold transition-all border ${
                        form.transaction_type === type
                          ? 'bg-brand-primary text-white border-brand-primary shadow-[0_0_12px_rgba(37,99,235,0.4)]'
                          : 'bg-slate-900 text-slate-400 border-brand-border hover:border-brand-primary/40 hover:text-slate-200'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Binary Toggles */}
              <div className="grid sm:grid-cols-3 gap-4">
                {/* New Device */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono uppercase text-slate-500 font-semibold flex items-center gap-1.5">
                    <Smartphone size={11} />
                    New Device
                  </label>
                  <div className="flex gap-2">
                    {([0, 1] as const).map(v => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setForm(f => ({ ...f, is_new_device: v }))}
                        className={`flex-1 py-1.5 rounded-lg text-[10px] font-mono font-bold border transition-all ${
                          form.is_new_device === v
                            ? v === 1 ? 'bg-brand-critical/20 text-brand-critical border-brand-critical/40' : 'bg-brand-success/20 text-brand-success border-brand-success/40'
                            : 'bg-slate-900 text-slate-500 border-brand-border hover:text-slate-300'
                        }`}
                      >
                        {v === 1 ? 'YES' : 'NO'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* VPN */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono uppercase text-slate-500 font-semibold flex items-center gap-1.5">
                    <Wifi size={11} />
                    VPN Detected
                  </label>
                  <div className="flex gap-2">
                    {([0, 1] as const).map(v => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setForm(f => ({ ...f, is_vpn: v }))}
                        className={`flex-1 py-1.5 rounded-lg text-[10px] font-mono font-bold border transition-all ${
                          form.is_vpn === v
                            ? v === 1 ? 'bg-brand-critical/20 text-brand-critical border-brand-critical/40' : 'bg-brand-success/20 text-brand-success border-brand-success/40'
                            : 'bg-slate-900 text-slate-500 border-brand-border hover:text-slate-300'
                        }`}
                      >
                        {v === 1 ? 'YES' : 'NO'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* New Beneficiary */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono uppercase text-slate-500 font-semibold flex items-center gap-1.5">
                    <Users size={11} />
                    New Beneficiary
                  </label>
                  <div className="flex gap-2">
                    {([0, 1] as const).map(v => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setForm(f => ({ ...f, is_new_beneficiary: v }))}
                        className={`flex-1 py-1.5 rounded-lg text-[10px] font-mono font-bold border transition-all ${
                          form.is_new_beneficiary === v
                            ? v === 1 ? 'bg-brand-critical/20 text-brand-critical border-brand-critical/40' : 'bg-brand-success/20 text-brand-success border-brand-success/40'
                            : 'bg-slate-900 text-slate-500 border-brand-border hover:text-slate-300'
                        }`}
                      >
                        {v === 1 ? 'YES' : 'NO'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Failed Logins Slider */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase text-slate-500 font-semibold flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <LogIn size={11} />
                    Failed Login Attempts
                  </span>
                  <span className={`font-bold text-xs ${form.failed_logins >= 5 ? 'text-brand-critical' : form.failed_logins >= 3 ? 'text-brand-warning' : 'text-brand-success'}`}>
                    {form.failed_logins} attempt{form.failed_logins !== 1 ? 's' : ''}
                  </span>
                </label>
                <input
                  type="range"
                  min={0}
                  max={10}
                  value={form.failed_logins}
                  onChange={(e) => setForm(f => ({ ...f, failed_logins: parseInt(e.target.value) }))}
                  className="w-full bg-slate-800 rounded-lg appearance-none h-2 cursor-pointer accent-brand-primary"
                />
                <div className="flex justify-between text-[9px] font-mono text-slate-600">
                  <span>0 (Safe)</span>
                  <span>5 (High Risk)</span>
                  <span>10 (Critical)</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <Button
                  type="submit"
                  className="flex-1 py-2.5 flex items-center justify-center gap-2 font-mono text-xs"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      RUNNING ML INFERENCE...
                    </>
                  ) : (
                    <>
                      <Zap size={14} />
                      ANALYZE TRANSACTION
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  className="px-4 py-2.5 flex items-center gap-2 font-mono text-xs"
                  onClick={handleReset}
                >
                  <RotateCcw size={13} />
                  Reset
                </Button>
              </div>
            </form>
          </Card>

          {/* Error Panel */}
          {error && (
            <div className="mt-4 p-4 bg-brand-critical/10 border border-brand-critical/30 rounded-xl flex items-start gap-3 font-mono text-xs text-brand-critical">
              <AlertTriangle size={16} className="shrink-0 mt-0.5" />
              <div>
                <p className="font-bold mb-0.5">CONNECTION ERROR</p>
                <p className="text-brand-critical/80">{error}</p>
                <p className="text-[10px] text-slate-500 mt-2">
                  Start the backend: <code className="bg-slate-900 px-1 py-0.5 rounded">python backend/app.py</code>
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right: Result Panel */}
        <div className="md:col-span-5 space-y-4">
          {/* Result Card */}
          <Card className={`p-6 flex flex-col items-center text-center transition-all ${result ? (result.status === 'Fraud' ? 'border-brand-critical/30 bg-brand-critical/5' : 'border-brand-success/30 bg-brand-success/5') : ''}`}>
            {!result && !loading && (
              <div className="py-8 font-mono text-center">
                <div className="w-24 h-24 rounded-full border-2 border-dashed border-slate-700 flex items-center justify-center mx-auto mb-4">
                  <Cpu size={36} className="text-slate-600" />
                </div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Awaiting Input</p>
                <p className="text-[10px] text-slate-600 mt-1">Fill the form and click Analyze</p>
              </div>
            )}

            {loading && (
              <div className="py-8 font-mono text-center">
                <div className="w-24 h-24 rounded-full border-2 border-brand-primary/30 flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <Cpu size={36} className="text-brand-primary animate-spin" />
                </div>
                <p className="text-xs text-brand-primary font-bold uppercase tracking-wider animate-pulse">Processing...</p>
                <p className="text-[10px] text-slate-500 mt-1">ML Model Inference Running</p>
              </div>
            )}

            {result && !loading && (
              <>
                <span className="text-[10px] font-bold text-slate-500 font-mono tracking-wider uppercase mb-4">
                  ML PREDICTION RESULT
                </span>

                {/* Circular Gauge */}
                <div className="relative w-40 h-40 flex items-center justify-center mb-4">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="80" cy="80" r="60" fill="none" stroke="rgba(51,65,85,0.3)" strokeWidth="10" />
                    <circle
                      cx="80" cy="80" r="60" fill="none"
                      stroke={getRiskColor(result.risk_score)}
                      strokeWidth="10"
                      strokeDasharray={circumference}
                      strokeDashoffset={circumference - (circumference * result.risk_score) / 100}
                      strokeLinecap="round"
                      className="transition-all duration-1000 ease-out"
                      style={{ filter: `drop-shadow(0 0 10px ${getRiskColor(result.risk_score)}66)` }}
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-4xl font-extrabold text-white font-mono">{result.risk_score}</span>
                    <span className="text-[9px] font-mono text-slate-400 uppercase">Risk / 100</span>
                  </div>
                </div>

                {/* Status Badge */}
                <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border mb-3 ${
                  result.status === 'Fraud'
                    ? 'bg-brand-critical/10 border-brand-critical/30 text-brand-critical'
                    : 'bg-brand-success/10 border-brand-success/30 text-brand-success'
                }`}>
                  {result.status === 'Fraud' ? (
                    <AlertTriangle size={18} className="animate-pulse" />
                  ) : (
                    <ShieldCheck size={18} />
                  )}
                  <span className="text-sm font-extrabold font-mono tracking-widest">
                    {result.status === 'Fraud' ? '⚠ FRAUD DETECTED' : '✓ TRANSACTION SAFE'}
                  </span>
                </div>

                <Badge type={getRiskBadge(result.risk_score)}>
                  {getRiskLabel(result.risk_score)} — {result.risk_score}%
                </Badge>

                <p className="text-[10px] text-slate-500 font-mono mt-3 leading-relaxed">
                  {result.status === 'Fraud'
                    ? 'The ML model detected high-risk transaction patterns. Review transaction parameters carefully.'
                    : 'Transaction parameters fall within normal behavioral baselines. No fraud indicators detected.'
                  }
                </p>
              </>
            )}
          </Card>

          {/* Parameter Summary */}
          <Card className="p-4">
            <h4 className="text-[10px] font-bold text-slate-500 font-mono uppercase tracking-wider mb-3 border-b border-brand-border pb-2">
              Active Transaction Parameters
            </h4>
            <div className="space-y-2 font-mono text-xs">
              {[
                { label: 'Amount', value: `₹ ${form.amount.toLocaleString()}`, icon: DollarSign },
                { label: 'Type', value: form.transaction_type, icon: CreditCard },
                { label: 'New Device', value: form.is_new_device ? 'YES ⚠' : 'NO ✓', icon: Smartphone },
                { label: 'VPN Active', value: form.is_vpn ? 'YES ⚠' : 'NO ✓', icon: Wifi },
                { label: 'Failed Logins', value: `${form.failed_logins} attempts`, icon: LogIn },
                { label: 'New Beneficiary', value: form.is_new_beneficiary ? 'YES ⚠' : 'NO ✓', icon: Users },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Icon size={10} />
                    {label}:
                  </span>
                  <span className={`font-bold ${value.includes('⚠') ? 'text-brand-warning' : value.includes('✓') ? 'text-brand-success' : 'text-white'}`}>
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Explainer Row */}
      <div className="grid sm:grid-cols-3 gap-4 font-mono">
        {[
          { title: 'Model', value: 'Random Forest Classifier', desc: 'Trained on synthetic banking dataset with 7 features (one-hot encoded).', color: 'text-brand-primary' },
          { title: 'Features', value: '12 Input Dimensions', desc: 'Amount, device flags, VPN, failed logins, beneficiary status, and transaction type.', color: 'text-brand-success' },
          { title: 'Endpoint', value: 'POST /predict', desc: 'Real-time inference via Flask REST API. Returns risk_score (0-100) + status.', color: 'text-brand-warning' },
        ].map((item, i) => (
          <Card key={i} className="p-4">
            <span className={`text-[9px] uppercase tracking-wider font-bold block mb-1 ${item.color}`}>{item.title}</span>
            <p className="text-white font-bold text-xs mb-1">{item.value}</p>
            <p className="text-slate-500 text-[10px] leading-relaxed font-sans">{item.desc}</p>
          </Card>
        ))}
      </div>
    </div>
  );
};
