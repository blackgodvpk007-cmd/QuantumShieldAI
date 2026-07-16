import React from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import {
  BrainCircuit, Globe, UserX,
  Radio, Bug
} from 'lucide-react';

const activeCves = [
  { id: "CVE-2026-9901", severity: "CRITICAL", score: 9.8, desc: "Remote Code Execution (RCE) vulnerability in Apache Kafka Banking Connector. Allows unauthenticated database writes.", status: "Blocked Vector" },
  { id: "CVE-2026-8842", severity: "HIGH", score: 8.4, desc: "Spring Framework API Route Bypass. Exploit attempts matching credentials stuffing patterns observed in European IP zones.", status: "Filter Active" },
  { id: "CVE-2026-4402", severity: "MEDIUM", score: 5.9, desc: "Redis Cache memory leakage. Potential exposure of transient user authentication cookies.", status: "Patched v12.1" }
];

const blacklistedIps = [
  { ip: "185.12.14.88", category: "Known VPN / Mullvad Exit Node", country: "Sweden", baseline: "30 attacks logged" },
  { ip: "95.105.10.84", category: "Tor Exit Relay / Darknet Proxy", country: "Russia", baseline: "142 hits today" },
  { ip: "220.181.108.5", category: "Hostile Botnet Scanner Node", country: "China", baseline: "73 brute forces" },
  { ip: "193.109.84.12", category: "Rogue Proxy / API Credential Abuse", country: "Germany", baseline: "4 wire failures" }
];

const threatActors = [
  { name: "Lazarus Group (APT-38)", vector: "SWIFT Banking Wire Frauds & Crypto Hijacking", focus: "Financial Mainframes & Escrow routes", status: "HIGH ACTIVITY" },
  { name: "APT-29 (Cozy Bear)", vector: "Spear Phishing & Identity/MFA Bypass", focus: "VP Accounts & Wealth Executives", status: "MODERATE" },
  { name: "LockBit 3.0 (Ransomware)", vector: "Credential Stuffing & Database Exfiltration", focus: "Retail Banking Datastores", status: "HIGH ACTIVITY" }
];

export const ThreatIntelligence: React.FC = () => {
  return (
    <div className="space-y-6 font-mono text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-brand-border pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-white tracking-wide font-mono flex items-center gap-2">
            <BrainCircuit className="text-brand-primary animate-pulse" size={22} />
            THREAT INTELLIGENCE CENTER (CTI)
          </h2>
          <p className="text-xs text-slate-500 font-mono">
            Active global malware feeds, CVE bulletins, and blacklisted proxy endpoints.
          </p>
        </div>
        <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-700 px-3 py-1 rounded-xl text-slate-400 font-bold">
          <Radio size={12} className="text-brand-critical animate-ping" />
          CYBER WARFARE LEVEL: INFOCON 2 (HIGH ALERT)
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-6">
        {/* Left: Active CVEs & Bulletins */}
        <Card className="md:col-span-7 p-5 space-y-4">
          <h3 className="text-xs font-bold text-slate-300 tracking-wider uppercase font-mono flex items-center gap-2 border-b border-brand-border pb-2">
            <Bug size={14} className="text-brand-critical" />
            Active CVE Bulletins (Critical Banking Impact)
          </h3>

          <div className="space-y-4">
            {activeCves.map((cve, idx) => (
              <div key={idx} className="p-3 border border-brand-border bg-slate-900/30 rounded-xl space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold">{cve.id}</span>
                    <Badge type={cve.score >= 8.5 ? 'critical' : 'warning'}>
                      Severity: {cve.severity} ({cve.score})
                    </Badge>
                  </div>
                  <span className="text-[10px] text-brand-success bg-brand-success/15 border border-brand-success/30 px-1.5 py-0.5 rounded">
                    {cve.status}
                  </span>
                </div>
                <p className="text-slate-400 font-sans leading-relaxed text-[11px]">{cve.desc}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Right: Blacklisted IPs */}
        <Card className="md:col-span-5 p-5 space-y-4">
          <h3 className="text-xs font-bold text-slate-300 tracking-wider uppercase font-mono flex items-center gap-2 border-b border-brand-border pb-2">
            <Globe size={14} className="text-brand-primary" />
            IP Blacklist Telemetry Nodes
          </h3>

          <div className="space-y-3">
            {blacklistedIps.map((black, idx) => (
              <div key={idx} className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/50 border border-slate-800">
                <div>
                  <span className="text-white font-bold block">{black.ip}</span>
                  <span className="text-[10px] text-slate-500 block">{black.category} | {black.country}</span>
                </div>
                <span className="text-[10px] text-brand-critical bg-brand-critical/10 border border-brand-critical/20 px-1.5 py-0.5 rounded">
                  {black.baseline}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Threat Actor Profiles */}
      <Card className="p-5 space-y-4">
        <h3 className="text-xs font-bold text-slate-300 tracking-wider uppercase font-mono flex items-center gap-2 border-b border-brand-border pb-2">
          <UserX size={14} className="text-brand-warning" />
          Active Threat Actor Profiles (APT Targets)
        </h3>

        <div className="grid sm:grid-cols-3 gap-4">
          {threatActors.map((actor, idx) => (
            <Card key={idx} className="p-4 border-slate-800 bg-slate-900/30 flex flex-col justify-between min-h-[140px]">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-white font-bold text-[11px] font-mono">{actor.name}</span>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono ${
                    actor.status === 'HIGH ACTIVITY' ? 'text-brand-critical bg-brand-critical/10 border border-brand-critical/20' : 'text-slate-400 bg-slate-800'
                  }`}>
                    {actor.status}
                  </span>
                </div>
                <div className="text-[10px] text-slate-400 leading-normal mb-2">
                  <span className="text-slate-500 block">Primary Vector:</span>
                  {actor.vector}
                </div>
              </div>
              <div className="text-[9px] text-slate-500 border-t border-brand-border pt-2 font-mono">
                Bank Target: {actor.focus}
              </div>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  );
};
