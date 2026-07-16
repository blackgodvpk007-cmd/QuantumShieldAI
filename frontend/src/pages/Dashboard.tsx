import React from 'react';
import { useSecurity } from '../context/SecurityContext';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
  BarChart, Bar,
  AreaChart, Area
} from 'recharts';
import {
  CreditCard, ShieldAlert, Users, ShieldCheck, Key,
  TrendingUp, TrendingDown, ArrowUpRight, ArrowRight
} from 'lucide-react';

// Recharts data setups
const fraudTrendData = [
  { day: 'Mon', fraud: 2 },
  { day: 'Tue', fraud: 5 },
  { day: 'Wed', fraud: 3 },
  { day: 'Thu', fraud: 8 },
  { day: 'Fri', fraud: 4 },
  { day: 'Sat', fraud: 12 },
  { day: 'Sun', fraud: 7 },
];

const riskDistributionData = [
  { name: 'Low', value: 45, color: '#10B981' },
  { name: 'Medium', value: 25, color: '#3B82F6' },
  { name: 'High', value: 20, color: '#F59E0B' },
  { name: 'Critical', value: 10, color: '#EF4444' },
];

const attackTypesData = [
  { name: 'API Abuse', count: 142 },
  { name: 'Brute Force', count: 89 },
  { name: 'Session Hijack', count: 64 },
  { name: 'Wire Anomaly', count: 48 },
  { name: 'Sim Swap', count: 32 },
];

const txTimelineData = [
  { time: '02:00', volume: 12000, blocked: 40 },
  { time: '06:00', volume: 15000, blocked: 90 },
  { time: '10:00', volume: 45000, blocked: 320 },
  { time: '14:00', volume: 55000, blocked: 410 },
  { time: '18:00', volume: 38000, blocked: 180 },
  { time: '22:00', volume: 22000, blocked: 60 },
];

export const Dashboard: React.FC = () => {
  const { alerts, setActiveTab, setSelectedAlertId, dashboardStats } = useSecurity();

  // Metrics details
  const metricCards = [
    {
      title: "Total Transactions",
      value: dashboardStats ? dashboardStats.total_transactions.toLocaleString() : "0",
      trend: "+14.2% vs yesterday",
      trendDir: "up",
      icon: CreditCard,
      color: "text-blue-500",
    },
    {
      title: "Fraud Alerts",
      value: dashboardStats ? dashboardStats.fraud_alerts.toString() : alerts.filter(a => a.status === 'Open').length.toString(),
      trend: "Requires immediate attention",
      trendDir: "neutral",
      icon: ShieldAlert,
      color: "text-red-500",
    },
    {
      title: "High Risk Accounts",
      value: dashboardStats ? dashboardStats.high_risk_accounts.toLocaleString() : "0",
      trend: "+2 identified this hour",
      trendDir: "up",
      icon: Users,
      color: "text-amber-500",
    },
    {
      title: "Blocked Attacks",
      value: dashboardStats ? dashboardStats.blocked_attacks.toLocaleString() : "0",
      trend: "99.85% Auto-mitigated",
      trendDir: "up",
      icon: ShieldCheck,
      color: "text-emerald-500",
    },
    {
      title: "Today's Logins",
      value: "84,204",
      trend: "-1.5% login success velocity",
      trendDir: "down",
      icon: Key,
      color: "text-slate-400",
    },
  ];

  const handleInspectAlert = (id: string) => {
    setSelectedAlertId(id);
    setActiveTab('Live Alerts');
  };

  const getRiskBadgeType = (score: number) => {
    if (score >= 80) return 'critical';
    if (score >= 60) return 'warning';
    if (score >= 45) return 'info';
    return 'success';
  };

  return (
    <div className="space-y-6">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-brand-border pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-white tracking-wide font-mono">
            COMMAND CONSOLE
          </h2>
          <p className="text-xs text-slate-500 font-mono">
            Active security logs and behavioral heuristics scan overview.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm" onClick={() => setActiveTab('Live Alerts')}>
            View System Logs
          </Button>
          <Button size="sm" onClick={() => setActiveTab('Investigations')}>
            Launch Graph Tool
          </Button>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        {metricCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <Card key={idx} className="p-4 flex flex-col justify-between min-h-[110px] lg:col-span-1 col-span-2">
              <div className="flex items-start justify-between">
                <span className="text-[10px] font-bold text-slate-500 font-mono tracking-wider uppercase block">
                  {card.title}
                </span>
                <Icon size={16} className={`${card.color}`} />
              </div>
              <div className="mt-2">
                <span className="text-xl font-extrabold text-white block tracking-tight font-mono">
                  {card.value}
                </span>
                <span className={`text-[9px] font-mono flex items-center gap-1 mt-0.5 ${
                  card.trendDir === 'up' ? 'text-brand-success' : card.trendDir === 'down' ? 'text-brand-critical' : 'text-slate-400'
                }`}>
                  {card.trendDir === 'up' && <TrendingUp size={10} />}
                  {card.trendDir === 'down' && <TrendingDown size={10} />}
                  {card.trend}
                </span>
              </div>
            </Card>
          );
        })}

        {/* AI Accuracy Counter (Circle Gauge) */}
        <Card className="p-4 flex flex-col justify-between items-center text-center lg:col-span-1 col-span-2 min-h-[110px] border-brand-primary/20">
          <span className="text-[10px] font-bold text-slate-500 font-mono tracking-wider uppercase">
            AI ACCURACY
          </span>
          <div className="relative flex items-center justify-center my-1">
            <svg className="w-12 h-12">
              <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(37,99,235,0.1)" strokeWidth="4" />
              <circle cx="24" cy="24" r="20" fill="none" stroke="#2563EB" strokeWidth="4" strokeDasharray="125" strokeDashoffset="2.5" strokeLinecap="round" className="rotate-[-90deg] origin-center" />
            </svg>
            <span className="absolute text-[10px] font-extrabold text-white font-mono">99.8%</span>
          </div>
          <span className="text-[9px] font-mono text-brand-success">Heuristic Mode</span>
        </Card>
      </div>

      {/* Grid: Four Charts */}
      <div className="grid md:grid-cols-12 gap-6">
        {/* Fraud Trend Line Chart */}
        <Card className="md:col-span-8 p-5">
          <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-4 font-mono">
            7-Day Fraud Incident Index
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={fraudTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(51, 65, 85, 0.2)" />
                <XAxis dataKey="day" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px' }}
                  labelStyle={{ color: '#94A3B8', fontSize: '11px', fontFamily: 'monospace' }}
                  itemStyle={{ color: '#EF4444', fontSize: '12px', fontFamily: 'monospace' }}
                />
                <Line type="monotone" dataKey="fraud" stroke="#EF4444" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Risk Distribution Pie Chart */}
        <Card className="md:col-span-4 p-5 flex flex-col justify-between">
          <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-4 font-mono">
            Alert Risk Index
          </h3>
          <div className="h-44 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {riskDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '12px', fontFamily: 'monospace' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
            {riskDistributionData.map((d, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full block" style={{ backgroundColor: d.color }} />
                <span className="text-slate-400">{d.name} ({d.value}%)</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid md:grid-cols-12 gap-6">
        {/* Attack Types Bar Chart */}
        <Card className="md:col-span-4 p-5">
          <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-4 font-mono">
            Attack Vectors Detections
          </h3>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attackTypesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(51, 65, 85, 0.2)" />
                <XAxis dataKey="name" stroke="#64748B" fontSize={9} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px' }}
                  itemStyle={{ color: '#3B82F6', fontSize: '11px', fontFamily: 'monospace' }}
                />
                <Bar dataKey="count" fill="#2563EB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Transaction Volume Area Chart */}
        <Card className="md:col-span-8 p-5">
          <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-4 font-mono">
            Transaction Activity Volume vs Blocked Events
          </h3>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={txTimelineData}>
                <defs>
                  <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(51, 65, 85, 0.2)" />
                <XAxis dataKey="time" stroke="#64748B" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px' }}
                />
                <Area type="monotone" dataKey="volume" stroke="#2563EB" fillOpacity={1} fill="url(#colorVolume)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Recent Alerts Table */}
      <Card className="p-0 overflow-hidden border-brand-border">
        <div className="p-5 border-b border-brand-border flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase font-mono">
            Recent Fraud & Cybersecurity Incidents
          </h3>
          <Button variant="ghost" size="sm" className="flex items-center gap-1 text-[11px] font-mono" onClick={() => setActiveTab('Live Alerts')}>
            Full Table <ArrowRight size={12} />
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-950/40 text-[10px] text-slate-500 font-mono border-b border-brand-border uppercase tracking-wider">
                <th className="py-3 px-5 font-semibold">User</th>
                <th className="py-3 px-5 font-semibold">Risk Score</th>
                <th className="py-3 px-5 font-semibold">Threat Vector</th>
                <th className="py-3 px-5 font-semibold">Status</th>
                <th className="py-3 px-5 font-semibold">Logged Time</th>
                <th className="py-3 px-5 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40">
              {alerts.slice(0, 5).map((alert) => (
                <tr key={alert.id} className="hover:bg-slate-900/30 transition-colors">
                  <td className="py-3.5 px-5 font-semibold text-white">{alert.user}</td>
                  <td className="py-3.5 px-5">
                    <Badge type={getRiskBadgeType(alert.riskScore)}>
                      {alert.riskScore}/100
                    </Badge>
                  </td>
                  <td className="py-3.5 px-5 font-mono text-slate-300 text-[11px]">{alert.threat}</td>
                  <td className="py-3.5 px-5">
                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-mono border ${
                      alert.status === 'Open' ? 'text-red-400 border-red-500/20 bg-red-950/20' :
                      alert.status === 'Investigating' ? 'text-amber-400 border-amber-500/20 bg-amber-950/20' :
                      'text-slate-400 border-slate-700 bg-slate-800/30'
                    }`}>
                      {alert.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-slate-500 font-mono text-[10px]">{alert.time}</td>
                  <td className="py-3.5 px-5 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="px-2 py-1 rounded hover:bg-slate-800"
                      onClick={() => handleInspectAlert(alert.id)}
                    >
                      <ArrowUpRight size={14} className="text-brand-primary" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
