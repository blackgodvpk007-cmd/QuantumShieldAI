import React, { useState } from 'react';
import { useSecurity } from '../context/SecurityContext';
import { NetworkGraph } from '../components/NetworkGraph';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import {
  ShieldAlert, GitFork, Cpu, DollarSign, User,
  Globe, Laptop, MapPin, AlertTriangle
} from 'lucide-react';

export const AlertDetails: React.FC = () => {
  const { alerts, selectedAlertId, updateAlertStatus } = useSecurity();
  const [subTab, setSubTab] = useState<'diagnostics' | 'graph'>('diagnostics');

  // Find active alert
  const alert = alerts.find(a => a.id === selectedAlertId) || alerts[0];

  if (!alert) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-slate-500 font-mono">
        <ShieldAlert size={48} className="animate-pulse mb-3" />
        <p>No alert selected for investigation.</p>
        <p className="text-xs mt-1">Select an incident from the Live Alerts console.</p>
      </div>
    );
  }

  const getRiskColor = (score: number) => {
    if (score >= 80) return '#EF4444'; // Red
    if (score >= 60) return '#F59E0B'; // Orange
    if (score >= 40) return '#3B82F6'; // Blue
    return '#10B981'; // Green
  };

  const getRiskBadgeType = (score: number) => {
    if (score >= 80) return 'critical';
    if (score >= 60) return 'warning';
    if (score >= 45) return 'info';
    return 'success';
  };

  return (
    <div className="space-y-6">
      {/* Subtab selection headers */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-brand-border pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-slate-900 border border-slate-700 rounded-xl">
            <ShieldAlert className="text-brand-critical" size={20} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold font-mono text-slate-500 uppercase">CASE FILE</span>
              <span className="text-[10px] font-bold font-mono text-slate-400">/</span>
              <span className="text-[10px] font-bold font-mono text-brand-primary uppercase">{alert.id}</span>
            </div>
            <h2 className="text-sm font-extrabold text-white tracking-wide font-mono mt-0.5">
              Incident Investigator: {alert.user}
            </h2>
          </div>
        </div>

        {/* Sub tab buttons */}
        <div className="flex bg-slate-900/60 p-1 border border-brand-border rounded-xl">
          <button
            onClick={() => setSubTab('diagnostics')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
              subTab === 'diagnostics' ? 'bg-brand-primary text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Diagnostics
          </button>
          <button
            onClick={() => setSubTab('graph')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all flex items-center gap-1.5 ${
              subTab === 'graph' ? 'bg-brand-primary text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <GitFork size={12} />
            Forensic Graph
          </button>
        </div>
      </div>

      {subTab === 'graph' ? (
        <Card className="p-6 border-brand-border">
          <NetworkGraph />
        </Card>
      ) : (
        <div className="grid md:grid-cols-12 gap-6">
          {/* Left Column: Metrics, Gauge, Reasons */}
          <div className="md:col-span-4 space-y-6">
            {/* Risk Gauge Card */}
            <Card className="p-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
              <span className="text-[10px] font-bold text-slate-500 font-mono tracking-wider uppercase mb-4">
                RISK THREAT COEFFICIENT
              </span>

              {/* Large Circular SVG Gauge */}
              <div className="relative w-36 h-36 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  {/* Gauge background */}
                  <circle
                    cx="72"
                    cy="72"
                    r="60"
                    fill="none"
                    stroke="rgba(51, 65, 85, 0.2)"
                    strokeWidth="8"
                  />
                  {/* Gauge fill */}
                  <circle
                    cx="72"
                    cy="72"
                    r="60"
                    fill="none"
                    stroke={getRiskColor(alert.riskScore)}
                    strokeWidth="8"
                    strokeDasharray="377" // 2 * pi * r
                    strokeDashoffset={377 - (377 * alert.riskScore) / 100}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                    style={{ filter: 'drop-shadow(0 0 8px rgba(239, 68, 68, 0.3))' }}
                  />
                </svg>
                {/* Center score */}
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-3xl font-extrabold text-white font-mono tracking-tighter">
                    {alert.riskScore}
                  </span>
                  <span className="text-[9px] font-mono uppercase text-slate-400">Score / 100</span>
                </div>
              </div>

              {/* AI Confidence Progress Bar */}
              <div className="w-full mt-6 space-y-1.5 text-left">
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-slate-400 flex items-center gap-1">
                    <Cpu size={12} className="text-brand-primary" />
                    AI Heuristic Confidence:
                  </span>
                  <span className="text-white font-bold">{alert.aiConfidence}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-900 border border-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand-primary rounded-full transition-all duration-1000"
                    style={{ width: `${alert.aiConfidence}%` }}
                  />
                </div>
              </div>
            </Card>

            {/* Audit Status Action Console */}
            <Card className="p-5 space-y-4">
              <span className="text-[10px] font-bold text-slate-500 font-mono tracking-wider uppercase block border-b border-brand-border pb-2">
                AUDIT ACTIONS CONSOLE
              </span>
              <div className="text-xs font-mono">
                <span className="text-slate-500">Active status:</span>{' '}
                <Badge type={getRiskBadgeType(alert.riskScore)}>{alert.status}</Badge>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant={alert.status === 'Investigating' ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() => updateAlertStatus(alert.id, 'Investigating')}
                  className="w-full py-2 font-mono text-[10px]"
                >
                  INVESTIGATE
                </Button>
                <Button
                  variant={alert.status === 'Resolved' ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() => updateAlertStatus(alert.id, 'Resolved')}
                  className="w-full py-2 font-mono text-[10px]"
                >
                  RESOLVE
                </Button>
                <Button
                  variant={alert.status === 'Dismissed' ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() => updateAlertStatus(alert.id, 'Dismissed')}
                  className="w-full py-2 font-mono text-[10px] col-span-2"
                >
                  DISMISS AS FALSE ALARM
                </Button>
              </div>
            </Card>

            {/* Reason Cards list */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-slate-500 font-mono tracking-wider uppercase block">
                ANOMALY REASON CARDS
              </span>
              <div className="space-y-2">
                {alert.reasonCards.map((reason, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3 rounded-xl border border-brand-border bg-slate-900/40 text-xs font-semibold"
                  >
                    <div className="w-5 h-5 rounded bg-brand-critical/10 flex items-center justify-center text-brand-critical">
                      <AlertTriangle size={12} />
                    </div>
                    <div className="font-mono text-slate-300">{reason}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Details Grids & City Map */}
          <div className="md:col-span-8 space-y-6">
            {/* Grids containing Transaction, Behaviour, and Device metadata */}
            <div className="grid sm:grid-cols-3 gap-4">
              {/* Transaction details card */}
              <Card className="p-4 border-slate-800 bg-slate-900/30">
                <div className="flex items-center gap-2 text-slate-400 mb-3">
                  <DollarSign size={15} className="text-brand-primary" />
                  <span className="text-[10px] font-bold font-mono uppercase tracking-wider">Transaction Data</span>
                </div>
                <div className="space-y-2 font-mono text-xs">
                  <div>
                    <span className="text-slate-500 text-[10px] block">WIRE AMOUNT</span>
                    <span className="text-white font-bold text-sm">{alert.amount}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block">BENEFICIARY</span>
                    <span className="text-slate-300 truncate block">{alert.beneficiary}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block">MERCHANT ACCOUNT</span>
                    <span className="text-slate-300 truncate block">{alert.merchant}</span>
                  </div>
                </div>
              </Card>

              {/* User behaviour card */}
              <Card className="p-4 border-slate-800 bg-slate-900/30">
                <div className="flex items-center gap-2 text-slate-400 mb-3">
                  <User size={15} className="text-brand-success" />
                  <span className="text-[10px] font-bold font-mono uppercase tracking-wider">User Heuristics</span>
                </div>
                <div className="space-y-2 font-mono text-xs">
                  <div>
                    <span className="text-slate-500 text-[10px] block">FAIL LOGINS TODAY</span>
                    <span className="text-brand-warning font-bold">3 attempts</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block">AVG WIRE RANGE</span>
                    <span className="text-slate-300">$10,000 - $18,000</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block">BEHAVIOR INDEX</span>
                    <span className="text-brand-critical font-bold">Anomaly (+1600%)</span>
                  </div>
                </div>
              </Card>

              {/* Device information card */}
              <Card className="p-4 border-slate-800 bg-slate-900/30">
                <div className="flex items-center gap-2 text-slate-400 mb-3">
                  <Laptop size={15} className="text-purple-400" />
                  <span className="text-[10px] font-bold font-mono uppercase tracking-wider">Device Fingerprint</span>
                </div>
                <div className="space-y-2 font-mono text-xs">
                  <div>
                    <span className="text-slate-500 text-[10px] block">CLIENT AGENT</span>
                    <span className="text-slate-300 truncate block">{alert.device.split(' / ')[0]}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block">DEVICE FINGERPRINT</span>
                    <span className="text-slate-300 font-bold block">{alert.deviceFingerprint}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block">IP LOCATION ORIGIN</span>
                    <span className="text-slate-300 truncate block">{alert.ip}</span>
                  </div>
                </div>
              </Card>
            </div>

            {/* City Location Map representation */}
            <Card className="p-5">
              <div className="flex items-center justify-between mb-3 border-b border-brand-border pb-2">
                <div className="flex items-center gap-2 text-slate-300">
                  <MapPin size={16} className="text-brand-critical animate-pulse" />
                  <span className="text-xs font-bold font-mono uppercase">Forensic Location: {alert.location}</span>
                </div>
                <span className="text-[9px] font-mono text-slate-500">Lat: {alert.latitude} | Lon: {alert.longitude}</span>
              </div>
              
              <div className="h-44 relative bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex items-center justify-center">
                {/* Visual coordinate target grid representing a map */}
                <div className="absolute inset-0 matrix-bg opacity-20" />
                <div className="absolute w-28 h-28 border border-brand-critical/20 rounded-full animate-ping opacity-50" />
                <div className="absolute w-12 h-12 border border-brand-critical/30 rounded-full animate-pulse" />
                
                {/* Dynamic radar targets */}
                <div className="z-10 text-center font-mono">
                  <Globe size={32} className="text-brand-critical mx-auto mb-2 animate-bounce" />
                  <div className="text-xs font-bold text-white uppercase">{alert.location.split(',')[0]} NODE</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">IP Node: {alert.ip}</div>
                </div>

                <div className="absolute bottom-2 right-3 text-[9px] font-mono text-slate-500">
                  TELEMETRY MATRIX: CONNECTED
                </div>
              </div>
            </Card>

            {/* Audit Logs & Action Timeline */}
            <Card className="p-5">
              <span className="text-[10px] font-bold text-slate-500 font-mono tracking-wider uppercase block border-b border-brand-border pb-2 mb-4">
                CASE HISTORY AUDIT LOGS
              </span>
              <div className="relative border-l-2 border-slate-800 pl-4 ml-2 space-y-4 text-xs font-mono">
                {/* Timeline Node 1 */}
                <div className="relative">
                  <div className="absolute -left-[21px] top-1 w-2 h-2 rounded-full bg-brand-critical border border-slate-900" />
                  <div className="text-slate-400">
                    <span className="text-white font-bold">Mainframe security alert logged: </span>
                    Wire amount {alert.amount} exceeded user baseline profile. Flagged for fraud review.
                  </div>
                  <span className="text-[9px] text-slate-500 block mt-0.5">10 mins ago - System AI Heuristic Engine</span>
                </div>

                {/* Timeline Node 2 */}
                <div className="relative">
                  <div className="absolute -left-[21px] top-1 w-2 h-2 rounded-full bg-brand-warning border border-slate-900" />
                  <div className="text-slate-400">
                    <span className="text-white font-bold">API transaction paused: </span>
                    Automated bank clearing gateway paused wire transfer route destination {alert.merchant}.
                  </div>
                  <span className="text-[9px] text-slate-500 block mt-0.5">9 mins ago - Banking API Gateway</span>
                </div>

                {/* Timeline Node 3 */}
                <div className="relative">
                  <div className="absolute -left-[21px] top-1 w-2 h-2 rounded-full bg-brand-primary border border-slate-900" />
                  <div className="text-slate-400">
                    <span className="text-white font-bold">Telemetry match completed: </span>
                    IP address {alert.ip} mapped to VPN server. Location {alert.location} marked as high risk anomaly.
                  </div>
                  <span className="text-[9px] text-slate-500 block mt-0.5">8 mins ago - IP Geolocation API</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};
