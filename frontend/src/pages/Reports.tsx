import React, { useState } from 'react';
import { useSecurity } from '../context/SecurityContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import {
  FileText, Download, ShieldCheck, CalendarRange, Clock,
  FileCode, Layers, FileSpreadsheet, Loader2
} from 'lucide-react';

export const Reports: React.FC = () => {
  const { alerts } = useSecurity();
  const [downloading, setDownloading] = useState<string | null>(null);

  const triggerCSVDownload = (format: 'csv' | 'excel' | 'pdf') => {
    setDownloading(format);

    setTimeout(() => {
      let fileContent = '';
      let fileName = `QuantumShield_ThreatReport_${new Date().toISOString().slice(0, 10)}`;
      let mimeType = 'text/csv;charset=utf-8;';

      if (format === 'csv' || format === 'excel') {
        // Build headers
        const headers = ['Incident ID', 'User', 'Account', 'Risk Score', 'Threat Classification', 'Location', 'Device', 'Logged Time', 'Status', 'IP Address', 'Amount'];
        const rows = alerts.map(a => [
          a.id,
          a.user,
          a.account,
          a.riskScore,
          `"${a.threat.replace(/"/g, '""')}"`,
          `"${a.location.replace(/"/g, '""')}"`,
          `"${a.device.replace(/"/g, '""')}"`,
          a.time,
          a.status,
          a.ip,
          a.amount
        ]);

        const separator = format === 'excel' ? '\t' : ',';
        const csvContent = [headers.join(separator), ...rows.map(r => r.join(separator))].join('\n');
        
        fileContent = csvContent;
        fileName += format === 'excel' ? '.xls' : '.csv';
        mimeType = format === 'excel' ? 'application/vnd.ms-excel' : 'text/csv';
      } else {
        // PDF Simulation as a formatted Text security report audit
        const lines = [
          '========================================================================',
          '                 QUANTUMSHIELD AI BANK SECURITY MAIN SYSTEM             ',
          '                       THREAT INCIDENTS EXPORT FILE                      ',
          '========================================================================',
          `Generated: ${new Date().toUTCString()}`,
          `Total Threats Flagged: ${alerts.length}`,
          `Average Risk Score: ${Math.round(alerts.reduce((acc, curr) => acc + curr.riskScore, 0) / alerts.length)}/100`,
          '------------------------------------------------------------------------',
          '',
          ...alerts.map(a => [
            `CASE FILE: ${a.id} [RISK: ${a.riskScore}/100] [STATUS: ${a.status}]`,
            `User Node: ${a.user} (Account: ${a.account})`,
            `IP Location: ${a.ip} (${a.location})`,
            `Device Identifier: ${a.device}`,
            `Transfer Volume Flagged: ${a.amount}`,
            `AI Reason Triggers: ${a.reasonCards.join(', ')}`,
            '------------------------------------------------------------------------'
          ].join('\n')),
          '========================================================================',
          '                         EOF - END OF RECORD FILE                       ',
          '========================================================================'
        ];
        fileContent = lines.join('\n');
        fileName += '.txt';
        mimeType = 'text/plain';
      }

      // Trigger actual native browser download
      const blob = new Blob([fileContent], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', fileName);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setDownloading(null);
    }, 1000);
  };

  const summaryCards = [
    { title: "Compliance Score", value: "PCI-DSS v4.0", status: "100% Compliant", icon: ShieldCheck, color: "text-brand-success" },
    { title: "Active Scheduled Scans", value: "48 Daily", status: "Next scan: In 4h 12m", icon: CalendarRange, color: "text-brand-primary" },
    { title: "Indexed System Logs", value: "1,240,843", status: "Retention: 365 Days", icon: Layers, color: "text-slate-400" },
    { title: "Emergency Backups", value: "Offsite Encrypted", status: "Sync verified: 23m ago", icon: Clock, color: "text-brand-success" }
  ];

  const reportsList = [
    { name: "Monthly Transaction Fraud & Anomalies Audit", desc: "Detailed breakdown of wire activities, blocked routes, and high risk profiles.", id: "REP-2026-M06", size: "1.4 MB" },
    { name: "SIEM & Threat Vector Classification Log", desc: "Comprehensive mapping of credential stuffings, API bypasses, and host jumps.", id: "REP-2026-T12", size: "840 KB" },
    { name: "FDIC / PCI Compliance Audit Blueprint", desc: "Security posture audit matching banking compliance regulations and MFA validation.", id: "REP-2026-C01", size: "2.1 MB" }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-brand-border pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-white tracking-wide font-mono">
            COMPLIANCE & REPORTS HUB
          </h2>
          <p className="text-xs text-slate-500 font-mono">
            Download certified audit reports and export raw SOC incident database records.
          </p>
        </div>
      </div>

      {/* Summary grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <Card key={idx} className="p-4 flex gap-4 items-center">
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <Icon size={18} className={card.color} />
              </div>
              <div className="font-mono text-xs">
                <span className="text-slate-500 block uppercase text-[9px]">{card.title}</span>
                <span className="text-white font-bold block">{card.value}</span>
                <span className="text-[10px] text-slate-400 font-semibold">{card.status}</span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Main exports */}
      <div className="grid md:grid-cols-12 gap-6">
        {/* Left: Quick raw database export */}
        <Card className="md:col-span-4 p-5 flex flex-col justify-between border-brand-primary/20 bg-brand-primary/5">
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-300 tracking-wider uppercase font-mono flex items-center gap-1.5">
              <FileCode size={14} className="text-brand-primary" />
              Mainframe Database Export
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed font-mono">
              Export the active list of alerts, geolocation vectors, and risk profiles recorded in the global context memory.
            </p>
          </div>

          <div className="space-y-2 mt-6">
            {/* CSV export */}
            <Button
              className="w-full flex items-center justify-center gap-2 font-mono text-xs"
              onClick={() => triggerCSVDownload('csv')}
              disabled={downloading !== null}
            >
              {downloading === 'csv' ? (
                <Loader2 size={13} className="animate-spin" />
              ) : (
                <Download size={13} />
              )}
              EXPORT DATASET (CSV)
            </Button>

            {/* Excel export */}
            <Button
              variant="secondary"
              className="w-full flex items-center justify-center gap-2 font-mono text-xs"
              onClick={() => triggerCSVDownload('excel')}
              disabled={downloading !== null}
            >
              {downloading === 'excel' ? (
                <Loader2 size={13} className="animate-spin" />
              ) : (
                <FileSpreadsheet size={13} />
              )}
              EXPORT SHEET (EXCEL)
            </Button>

            {/* PDF export */}
            <Button
              variant="secondary"
              className="w-full flex items-center justify-center gap-2 font-mono text-xs"
              onClick={() => triggerCSVDownload('pdf')}
              disabled={downloading !== null}
            >
              {downloading === 'pdf' ? (
                <Loader2 size={13} className="animate-spin" />
              ) : (
                <FileText size={13} />
              )}
              EXPORT DOCUMENT (PDF)
            </Button>
          </div>
        </Card>

        {/* Right: Available PDF compliance blueprint reports */}
        <Card className="md:col-span-8 p-5">
          <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-4 font-mono">
            Certified Compliance Reports
          </h3>
          <div className="space-y-4">
            {reportsList.map((rep, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-brand-border bg-slate-900/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] bg-slate-800 border border-slate-700 px-1.5 py-0.5 rounded text-slate-400 font-mono font-bold">
                      {rep.id}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono font-semibold">{rep.size}</span>
                  </div>
                  <h4 className="text-xs font-bold text-white font-mono">{rep.name}</h4>
                  <p className="text-[11px] text-slate-400 font-sans leading-relaxed">{rep.desc}</p>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  className="flex items-center gap-1 shrink-0 font-mono text-xs"
                  onClick={() => triggerCSVDownload('pdf')}
                >
                  <Download size={12} />
                  Download PDF
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
