import React from 'react';
import { useSecurity, type Alert } from '../context/SecurityContext';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Search, Filter, ShieldAlert, ChevronRight, RotateCcw, AlertOctagon } from 'lucide-react';

export const LiveAlerts: React.FC = () => {
  const {
    alerts,
    setSelectedAlertId,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    riskFilter,
    setRiskFilter,
    locationFilter,
    setLocationFilter,
    threatFilter,
    setThreatFilter
  } = useSecurity();

  const handleInspect = (id: string) => {
    setSelectedAlertId(id);
    setActiveTab('Investigations');
  };

  const getRiskBadgeType = (score: number) => {
    if (score >= 80) return 'critical';
    if (score >= 60) return 'warning';
    if (score >= 45) return 'info';
    return 'success';
  };

  // Get unique locations and threat types for dropdowns
  const uniqueLocations = Array.from(new Set(alerts.map(a => a.location)));
  const uniqueThreats = Array.from(new Set(alerts.map(a => a.threat.split(' / ')[0])));

  // Local reset helper
  const handleResetFilters = () => {
    setSearchQuery('');
    setRiskFilter('All');
    setLocationFilter('All');
    setThreatFilter('All');
  };

  // Filter alerts based on criteria
  const filteredAlerts = alerts.filter((alert: Alert) => {
    // Search match (name, IP, ID, account)
    const matchesSearch =
      alert.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.ip.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.account.includes(searchQuery);

    // Risk level match
    let matchesRisk = true;
    if (riskFilter === 'Critical') matchesRisk = alert.riskScore >= 80;
    else if (riskFilter === 'High') matchesRisk = alert.riskScore >= 60 && alert.riskScore < 80;
    else if (riskFilter === 'Medium') matchesRisk = alert.riskScore >= 40 && alert.riskScore < 60;
    else if (riskFilter === 'Low') matchesRisk = alert.riskScore < 40;

    // Location match
    const matchesLocation = locationFilter === 'All' || alert.location === locationFilter;

    // Threat match
    const matchesThreat = threatFilter === 'All' || alert.threat.includes(threatFilter);

    return matchesSearch && matchesRisk && matchesLocation && matchesThreat;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-brand-border pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-white tracking-wide font-mono flex items-center gap-2">
            <ShieldAlert className="text-brand-critical animate-pulse" size={22} />
            LIVE SECURITY THREATS LOGS
          </h2>
          <p className="text-xs text-slate-500 font-mono">
            Direct mainframe API telemetry stream | Refresh: Auto (5s)
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" className="flex items-center gap-1.5" onClick={handleResetFilters}>
            <RotateCcw size={13} />
            Reset Filters
          </Button>
        </div>
      </div>

      {/* Filter panel */}
      <Card className="p-4 border-brand-border bg-slate-950/20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          {/* Search bar */}
          <div className="md:col-span-4 space-y-1.5">
            <label className="text-[10px] font-mono text-slate-500 uppercase font-semibold">Search Query</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
              <input
                type="text"
                placeholder="User, IP, account number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900 border border-brand-border focus:border-brand-primary/60 outline-none rounded-xl py-1.5 pl-9 pr-4 text-xs font-mono text-slate-300 placeholder-slate-500 transition-colors"
              />
            </div>
          </div>

          {/* Risk Dropdown */}
          <div className="md:col-span-2 space-y-1.5">
            <label className="text-[10px] font-mono text-slate-500 uppercase font-semibold">Risk Level</label>
            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="w-full bg-slate-900 border border-brand-border focus:border-brand-primary/60 outline-none rounded-xl py-1.5 px-3 text-xs font-mono text-slate-300 cursor-pointer"
            >
              <option value="All">All Risks</option>
              <option value="Critical">Critical (80+)</option>
              <option value="High">High (60-79)</option>
              <option value="Medium">Medium (40-59)</option>
              <option value="Low">Low (&lt;40)</option>
            </select>
          </div>

          {/* Location Dropdown */}
          <div className="md:col-span-3 space-y-1.5">
            <label className="text-[10px] font-mono text-slate-500 uppercase font-semibold">Geographic Origin</label>
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="w-full bg-slate-900 border border-brand-border focus:border-brand-primary/60 outline-none rounded-xl py-1.5 px-3 text-xs font-mono text-slate-300 cursor-pointer"
            >
              <option value="All">All Locations</option>
              {uniqueLocations.map((loc, idx) => (
                <option key={idx} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          {/* Threat Type Dropdown */}
          <div className="md:col-span-3 space-y-1.5">
            <label className="text-[10px] font-mono text-slate-500 uppercase font-semibold">Threat Vector Category</label>
            <select
              value={threatFilter}
              onChange={(e) => setThreatFilter(e.target.value)}
              className="w-full bg-slate-900 border border-brand-border focus:border-brand-primary/60 outline-none rounded-xl py-1.5 px-3 text-xs font-mono text-slate-300 cursor-pointer"
            >
              <option value="All">All Categories</option>
              {uniqueThreats.map((threat, idx) => (
                <option key={idx} value={threat}>{threat}</option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Alert Stats indicator */}
      <div className="text-xs font-mono text-slate-400 flex items-center gap-2">
        <Filter size={12} className="text-brand-primary" />
        Showing <span className="text-white font-bold">{filteredAlerts.length}</span> of <span className="text-white">{alerts.length}</span> recorded log entries
      </div>

      {/* Main Table */}
      <Card className="p-0 overflow-hidden border-brand-border">
        {filteredAlerts.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-center text-slate-500 font-mono">
            <AlertOctagon size={48} className="text-slate-600 mb-4 animate-bounce" />
            <p className="text-sm font-bold">NO MATCHING SECURITY INCIDENTS</p>
            <p className="text-xs mt-1">Try clearing filters or search strings to expose raw logs.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-950/40 text-[10px] text-slate-500 font-mono border-b border-brand-border uppercase tracking-wider">
                  <th className="py-3 px-5 font-semibold">Incident ID</th>
                  <th className="py-3 px-5 font-semibold">Account / User</th>
                  <th className="py-3 px-5 font-semibold">Risk Score</th>
                  <th className="py-3 px-5 font-semibold">Threat Classification</th>
                  <th className="py-3 px-5 font-semibold">Origin Location</th>
                  <th className="py-3 px-5 font-semibold">Terminal Device</th>
                  <th className="py-3 px-5 font-semibold">Logged Time</th>
                  <th className="py-3 px-5 font-semibold">Audit Status</th>
                  <th className="py-3 px-5 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/40 font-mono">
                {filteredAlerts.map((alert) => (
                  <tr key={alert.id} className="hover:bg-slate-900/30 transition-colors group">
                    <td className="py-4 px-5 font-bold text-white text-[11px]">{alert.id}</td>
                    <td className="py-4 px-5 leading-normal">
                      <span className="font-bold text-white block">{alert.user}</span>
                      <span className="text-[10px] text-slate-500 block">{alert.account}</span>
                    </td>
                    <td className="py-4 px-5">
                      <Badge type={getRiskBadgeType(alert.riskScore)}>
                        {alert.riskScore}/100
                      </Badge>
                    </td>
                    <td className="py-4 px-5 text-slate-300 text-[11px] font-semibold">{alert.threat}</td>
                    <td className="py-4 px-5 text-slate-400">{alert.location}</td>
                    <td className="py-4 px-5 text-slate-500 text-[11px] truncate max-w-[150px]" title={alert.device}>
                      {alert.device}
                    </td>
                    <td className="py-4 px-5 text-slate-500 text-[10px]">{alert.time}</td>
                    <td className="py-4 px-5">
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] border ${
                        alert.status === 'Open' ? 'text-red-400 border-red-500/20 bg-red-950/20' :
                        alert.status === 'Investigating' ? 'text-amber-400 border-amber-500/20 bg-amber-950/20' :
                        alert.status === 'Resolved' ? 'text-emerald-400 border-emerald-500/20 bg-emerald-950/20' :
                        'text-slate-400 border-slate-700 bg-slate-800/30'
                      }`}>
                        {alert.status}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-right">
                      <Button
                        variant="secondary"
                        size="sm"
                        className="py-1 px-2.5 rounded flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity"
                        onClick={() => handleInspect(alert.id)}
                      >
                        Inspect
                        <ChevronRight size={12} />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
};
