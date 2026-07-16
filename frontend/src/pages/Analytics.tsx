import React from 'react';
import { Card } from '../components/ui/Card';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, AreaChart, Area, LineChart, Line, Legend
} from 'recharts';
import { Activity, Globe, Calendar } from 'lucide-react';

const cityData = [
  { city: 'Tokyo', value: 3.8 },
  { city: 'Shenzhen', value: 1.25 },
  { city: 'New York', value: 0.45 },
  { city: 'Frankfurt', value: 0.24 },
  { city: 'Rome', value: 0.08 },
];

const deviceData = [
  { name: 'Headless API Node', value: 45, color: '#EF4444' },
  { name: 'Mobile App Client', value: 25, color: '#10B981' },
  { name: 'Desktop Browser', value: 20, color: '#3B82F6' },
  { name: 'Unknown Emulator', value: 10, color: '#F59E0B' },
];

const attackTimelineData = [
  { week: 'Wk 1', credentialAbuse: 400, sessionHijacking: 240, wireAnomalies: 110 },
  { week: 'Wk 2', credentialAbuse: 300, sessionHijacking: 139, wireAnomalies: 220 },
  { week: 'Wk 3', credentialAbuse: 200, sessionHijacking: 980, wireAnomalies: 290 },
  { week: 'Wk 4', credentialAbuse: 278, sessionHijacking: 390, wireAnomalies: 200 },
  { week: 'Wk 5', credentialAbuse: 189, sessionHijacking: 480, wireAnomalies: 218 },
  { week: 'Wk 6', credentialAbuse: 239, sessionHijacking: 380, wireAnomalies: 250 },
  { week: 'Wk 7', credentialAbuse: 349, sessionHijacking: 430, wireAnomalies: 310 },
];

const riskDistributionData = [
  { range: '0-20', count: 142 },
  { range: '21-40', count: 98 },
  { range: '41-60', count: 64 },
  { range: '61-80', count: 105 },
  { range: '81-100', count: 37 },
];

const monthlyComparisonData = [
  { month: 'Jan', currentYear: 12, previousYear: 18 },
  { month: 'Feb', currentYear: 19, previousYear: 23 },
  { month: 'Mar', currentYear: 15, previousYear: 20 },
  { month: 'Apr', currentYear: 28, previousYear: 17 },
  { month: 'May', currentYear: 22, previousYear: 31 },
  { month: 'Jun', currentYear: 35, previousYear: 29 },
];

// Heatmap mock board (24 hours x 7 days volume matrix representation)
const heatmapHours = Array.from({ length: 24 }, (_, i) => i);
const heatmapDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const Analytics: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-brand-border pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-white tracking-wide font-mono">
            SECURITY DATA ANALYTICS
          </h2>
          <p className="text-xs text-slate-500 font-mono">
            Statistical audit logs of transaction risks and malicious payloads.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-700 rounded-xl px-3 py-1 text-xs font-mono text-slate-400">
          <Calendar size={13} />
          Range: Last 30 Days (Rolling)
        </div>
      </div>

      {/* Main grids */}
      <div className="grid md:grid-cols-12 gap-6">
        {/* Horizontal Bar Chart: Fraud by City */}
        <Card className="md:col-span-6 p-5">
          <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-4 font-mono flex items-center gap-2">
            <Globe size={14} className="text-brand-primary" />
            Fraud Wire Amount by Destination City (Millions USD)
          </h3>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cityData} layout="vertical" margin={{ left: 10, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(51, 65, 85, 0.15)" />
                <XAxis type="number" stroke="#64748B" fontSize={10} tickLine={false} />
                <YAxis dataKey="city" type="category" stroke="#64748B" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px' }}
                  itemStyle={{ color: '#EF4444', fontSize: '11px', fontFamily: 'monospace' }}
                />
                <Bar dataKey="value" fill="#EF4444" radius={[0, 4, 4, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Donut Chart: Fraud by Device */}
        <Card className="md:col-span-6 p-5 flex flex-col justify-between">
          <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-4 font-mono flex items-center gap-2">
            <Activity size={14} className="text-brand-success" />
            Threat Origins by Device User-Agent
          </h3>
          <div className="h-44 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={deviceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {deviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '11px', fontFamily: 'monospace' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-3 text-[10px] font-mono mt-2">
            {deviceData.map((d, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full block" style={{ backgroundColor: d.color }} />
                <span className="text-slate-400 truncate">{d.name} ({d.value}%)</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid md:grid-cols-12 gap-6">
        {/* Area Chart: Attack Timeline */}
        <Card className="md:col-span-8 p-5">
          <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-4 font-mono">
            Threat Vectors Frequency Timeline
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attackTimelineData}>
                <defs>
                  <linearGradient id="colorAbuse" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorHijack" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorWire" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(51, 65, 85, 0.15)" />
                <XAxis dataKey="week" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '10px', fontFamily: 'monospace' }} />
                <Area type="monotone" name="API Abuse" dataKey="credentialAbuse" stroke="#EF4444" fillOpacity={1} fill="url(#colorAbuse)" strokeWidth={2} />
                <Area type="monotone" name="Session Hijack" dataKey="sessionHijacking" stroke="#F59E0B" fillOpacity={1} fill="url(#colorHijack)" strokeWidth={2} />
                <Area type="monotone" name="Wire Anomaly" dataKey="wireAnomalies" stroke="#2563EB" fillOpacity={1} fill="url(#colorWire)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Histogram: Risk Score Distribution */}
        <Card className="md:col-span-4 p-5">
          <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-4 font-mono">
            Incident Risk Distribution
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={riskDistributionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(51, 65, 85, 0.15)" />
                <XAxis dataKey="range" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px' }}
                  itemStyle={{ color: '#10B981', fontSize: '11px', fontFamily: 'monospace' }}
                />
                <Bar dataKey="count" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid md:grid-cols-12 gap-6">
        {/* Dual Line Chart: Monthly Fraud Comparison */}
        <Card className="md:col-span-6 p-5">
          <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-4 font-mono">
            Heuristic Alerts: 2025 vs 2026 Comparison
          </h3>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyComparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(51, 65, 85, 0.15)" />
                <XAxis dataKey="month" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '10px', fontFamily: 'monospace' }} />
                <Line type="monotone" name="2026 (Current Year)" dataKey="currentYear" stroke="#2563EB" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" name="2025 (Previous Year)" dataKey="previousYear" stroke="#475569" strokeWidth={1.5} strokeDasharray="5 5" dot={{ r: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Heatmap Grid representation */}
        <Card className="md:col-span-6 p-5">
          <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-3 font-mono flex items-center justify-between">
            <span>Transaction Frequency Heatmap</span>
            <span className="text-[10px] text-slate-500 font-mono font-normal">Active hour blocks vs weekdays</span>
          </h3>
          <div className="flex flex-col gap-1 overflow-x-auto pt-2">
            <div className="flex gap-1">
              <span className="w-8 h-4 shrink-0 block" /> {/* spacer */}
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={i} className="text-[9px] font-mono text-slate-600 w-full text-center min-w-[12px]">
                  {i * 2}h
                </span>
              ))}
            </div>
            
            {heatmapDays.map((day, idx) => (
              <div key={idx} className="flex gap-1 items-center">
                <span className="text-[10px] font-mono text-slate-500 w-8 shrink-0">{day}</span>
                {heatmapHours.map((hour) => {
                  // Simulate heat values: busier in business hours, busier on Fri/Sat
                  let val = 0.15;
                  if (hour >= 9 && hour <= 17) val += 0.4;
                  if (idx >= 4) val += 0.25; // Fri/Sat/Sun
                  if (hour >= 20 || hour <= 4) val -= 0.1;
                  val = Math.max(0.08, Math.min(0.9, val + Math.random() * 0.15));

                  return (
                    <div
                      key={hour}
                      className="w-full h-4 rounded-[2px] transition-colors cursor-pointer hover:border hover:border-white/40 min-w-[12px]"
                      style={{
                        backgroundColor: `rgba(37, 99, 235, ${val})`,
                      }}
                      title={`${day} @ ${hour}:00 - Frequency Index: ${Math.round(val * 100)}%`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-end gap-1.5 text-[9px] font-mono text-slate-500 mt-4">
            <span>Low Volume</span>
            <span className="w-3.5 h-2 bg-brand-primary/10 rounded-[1px]" />
            <span className="w-3.5 h-2 bg-brand-primary/40 rounded-[1px]" />
            <span className="w-3.5 h-2 bg-brand-primary/75 rounded-[1px]" />
            <span className="w-3.5 h-2 bg-brand-primary rounded-[1px]" />
            <span>High Volume</span>
          </div>
        </Card>
      </div>
    </div>
  );
};
