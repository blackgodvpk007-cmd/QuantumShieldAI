import React, { useState } from 'react';
import { useSecurity } from '../context/SecurityContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import {
  Settings as SettingsIcon, ShieldCheck, BellRing, Link,
  UserCheck, Check, RefreshCcw
} from 'lucide-react';

export const Settings: React.FC = () => {
  const { settings, updateSettings, user, login } = useSecurity();
  const [analystName, setAnalystName] = useState(user?.name || 'Administrator');
  const [successMsg, setSuccessMsg] = useState('');

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (analystName.trim()) {
      login(analystName);
      setSuccessMsg('Profile information updated.');
      setTimeout(() => setSuccessMsg(''), 3000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-brand-border pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-white tracking-wide font-mono flex items-center gap-2">
            <SettingsIcon className="text-brand-primary" size={22} />
            SOC ADMINISTRATION PORTAL
          </h2>
          <p className="text-xs text-slate-500 font-mono">
            Manage terminal configurations, security baseline thresholds, and SIEM pipeline paths.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-6">
        {/* Left Column: Security baseline, SIEM integration */}
        <div className="md:col-span-7 space-y-6">
          {/* Security Preferences Card */}
          <Card className="p-5 space-y-4">
            <h3 className="text-xs font-bold text-slate-300 tracking-wider uppercase font-mono flex items-center gap-2 border-b border-brand-border pb-2">
              <ShieldCheck size={14} className="text-brand-success" />
              Mainframe Security Baseline
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-white block font-mono">Enforce MFA Authorization Tokens</span>
                  <span className="text-[10px] text-slate-500 font-mono block">Enforces OTP confirmation checks for transactions over $100K.</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.mfaEnabled}
                  onChange={(e) => updateSettings('mfaEnabled', e.target.checked)}
                  className="w-8 h-4 rounded bg-slate-900 border-slate-700 text-brand-primary focus:ring-0 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-white block font-mono">Verbose Mainframe API Log Entries</span>
                  <span className="text-[10px] text-slate-500 font-mono block">Logs payload buffers, headers, and device fingerprint tokens.</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.apiLogging}
                  onChange={(e) => updateSettings('apiLogging', e.target.checked)}
                  className="w-8 h-4 rounded bg-slate-900 border-slate-700 text-brand-primary focus:ring-0 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="text-slate-400">AI Mitigation Automation Threshold:</span>
                  <span className="text-brand-primary font-bold">{settings.aiAutomationLevel}%</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="99"
                  value={settings.aiAutomationLevel}
                  onChange={(e) => updateSettings('aiAutomationLevel', parseInt(e.target.value))}
                  className="w-full bg-slate-800 rounded-lg appearance-none h-1.5 cursor-pointer accent-brand-primary"
                />
                <span className="text-[9px] text-slate-500 block font-mono">
                  Risks exceeding this percentage automatically block wires without waiting for analyst reviews.
                </span>
              </div>
            </div>
          </Card>

          {/* SIEM API Integrations Card */}
          <Card className="p-5 space-y-4">
            <h3 className="text-xs font-bold text-slate-300 tracking-wider uppercase font-mono flex items-center gap-2 border-b border-brand-border pb-2">
              <Link size={14} className="text-brand-primary" />
              API SIEM Pipeline Connections
            </h3>

            <div className="space-y-3 font-mono text-xs">
              <label className="text-[10px] text-slate-500 uppercase font-semibold">Active Threat Aggregator</label>
              <select
                value={settings.siemIntegration}
                onChange={(e) => updateSettings('siemIntegration', e.target.value)}
                className="w-full bg-slate-900 border border-brand-border focus:border-brand-primary/60 outline-none rounded-xl py-2 px-3 text-slate-300 cursor-pointer"
              >
                <option value="CrowdStrike Falcon">CrowdStrike Falcon Sensor API</option>
                <option value="Splunk Enterprise SIEM">Splunk Enterprise SIEM</option>
                <option value="Microsoft Defender Center">Microsoft Defender Center</option>
                <option value="IBM QRadar Security">IBM QRadar Security Console</option>
              </select>

              <div className="mt-4 p-3 rounded-lg bg-slate-950/40 border border-brand-border flex items-center justify-between text-[10px]">
                <div className="flex items-center gap-2 text-brand-success">
                  <Check size={12} />
                  <span>Pipeline status: SYNCED & SECURED</span>
                </div>
                <button
                  onClick={() => updateSettings('siemIntegration', settings.siemIntegration)}
                  className="text-[9px] text-brand-primary flex items-center gap-1 hover:text-white transition-colors"
                >
                  <RefreshCcw size={10} /> Test Auth
                </button>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: User Management, Ticker Notifications */}
        <div className="md:col-span-5 space-y-6">
          {/* User Profile Console Card */}
          <Card className="p-5 space-y-4">
            <h3 className="text-xs font-bold text-slate-300 tracking-wider uppercase font-mono flex items-center gap-2 border-b border-brand-border pb-2">
              <UserCheck size={14} className="text-purple-400" />
              Active Analyst Profile
            </h3>

            {successMsg && (
              <div className="p-3 bg-brand-success/10 border border-brand-success/30 rounded-xl text-xs text-brand-success font-mono flex items-center gap-1.5">
                <Check size={12} />
                {successMsg}
              </div>
            )}

            <form onSubmit={handleProfileSave} className="space-y-4 font-mono text-xs">
              <div>
                <label className="block text-[10px] text-slate-500 uppercase font-semibold mb-1.5">Analyst Display Name</label>
                <input
                  type="text"
                  value={analystName}
                  onChange={(e) => setAnalystName(e.target.value)}
                  className="w-full bg-slate-900 border border-brand-border focus:border-brand-primary/60 outline-none rounded-xl py-2 px-3 text-slate-300"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-500 uppercase font-semibold mb-1.5">SOC Terminal Clearance Role</label>
                <input
                  type="text"
                  disabled
                  value={user?.role || 'Tier 3 Threat Analyst'}
                  className="w-full bg-slate-950 border border-slate-800 outline-none rounded-xl py-2 px-3 text-slate-500 cursor-not-allowed"
                />
              </div>

              <Button type="submit" size="sm" className="w-full py-2">
                Commit Changes
              </Button>
            </form>
          </Card>

          {/* Incident notification targets */}
          <Card className="p-5 space-y-4">
            <h3 className="text-xs font-bold text-slate-300 tracking-wider uppercase font-mono flex items-center gap-2 border-b border-brand-border pb-2">
              <BellRing size={14} className="text-brand-warning" />
              Log Notification Triggers
            </h3>

            <div className="space-y-3 text-xs font-mono">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded border-slate-700 bg-slate-900 text-brand-primary focus:ring-0" />
                Slack Alert Stream Integration
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded border-slate-700 bg-slate-900 text-brand-primary focus:ring-0" />
                SMS Failover Page Notification (Critical Alerts)
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer text-slate-500">
                <input type="checkbox" disabled className="rounded border-slate-800 bg-slate-950 text-slate-700 cursor-not-allowed" />
                Webhook Payload Stream (SIEM REST API)
              </label>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
