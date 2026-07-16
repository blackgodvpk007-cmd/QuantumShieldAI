import React, { useEffect, useState } from 'react';
import { useSecurity } from '../context/SecurityContext';
import { Shield, Navigation } from 'lucide-react';

interface CityNode {
  name: string;
  x: number; // percentage width
  y: number; // percentage height
  risk: number;
}

const locations: CityNode[] = [
  { name: 'Chicago (HQ Security Server)', x: 30, y: 40, risk: 0 },
  { name: 'Frankfurt, Germany', x: 50, y: 35, risk: 94 },
  { name: 'Shenzhen, China', x: 78, y: 55, risk: 82 },
  { name: 'Moscow, Russia', x: 62, y: 30, risk: 71 },
  { name: 'New York, USA', x: 34, y: 42, risk: 89 },
  { name: 'Lagos, Nigeria', x: 51, y: 65, risk: 45 },
  { name: 'Dublin, Ireland', x: 47, y: 33, risk: 15 },
  { name: 'Tokyo, Japan', x: 84, y: 46, risk: 96 },
  { name: 'Rome, Italy', x: 52, y: 40, risk: 68 }
];

export const FraudMap: React.FC = () => {
  const { selectedAlertId, alerts } = useSecurity();
  const activeAlert = alerts.find(a => a.id === selectedAlertId) || alerts[0];
  const [activeLocation, setActiveLocation] = useState<CityNode | null>(null);

  useEffect(() => {
    if (!activeAlert) return;
    const match = locations.find(loc => loc.name.toLowerCase().includes(activeAlert.location.split(',')[0].toLowerCase()));
    setActiveLocation(match || null);
  }, [activeAlert]);

  const getRiskColor = (risk: number) => {
    if (risk === 0) return '#2563EB'; // Blue for HQ
    if (risk >= 80) return '#EF4444'; // Red
    if (risk >= 60) return '#F59E0B'; // Orange
    if (risk >= 40) return '#10B981'; // Green
    return '#6B7280';
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-4 border-b border-brand-border pb-3">
        <div>
          <h3 className="text-sm font-semibold tracking-wider uppercase text-slate-300">
            Threat Geolocation Hub
          </h3>
          <p className="text-xs text-slate-500 mt-0.5 font-mono">
            Active Threat Telemetry Stream | Zoom: 1.0x
          </p>
        </div>
        <div className="flex items-center gap-1 bg-slate-900 border border-slate-700 px-2 py-0.5 rounded text-[10px] text-slate-400 font-mono">
          <Navigation size={10} className="text-brand-primary animate-pulse" />
          HQ Connection: ESTABLISHED
        </div>
      </div>

      <div className="flex-1 relative rounded-xl border border-brand-border bg-slate-950/70 overflow-hidden min-h-[350px] flex items-center justify-center">
        {/* Futuristic Map Canvas Grid */}
        <div className="absolute inset-0 matrix-bg opacity-15" />

        {/* Global coordinate overlay */}
        <svg className="w-full h-full min-h-[350px]" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice">
          <defs>
            <filter id="map-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Dotted World Silhouette Mockup */}
          {/* We will draw custom background latitude and longitude grid lines */}
          <g stroke="rgba(51, 65, 85, 0.2)" strokeWidth="0.5" fill="none">
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={`lat-${i}`} x1="0" y1={50 + i * 45} x2="800" y2={50 + i * 45} />
            ))}
            {Array.from({ length: 15 }).map((_, i) => (
              <line key={`lon-${i}`} x1={50 + i * 50} y1="0" x2={50 + i * 50} y2="450" />
            ))}
          </g>

          {/* Draw connecting threat telemetry curves (HQ to other cities) */}
          {locations.map((loc, idx) => {
            if (idx === 0) return null; // HQ node

            const hq = locations[0];
            const startX = (hq.x * 800) / 100;
            const startY = (hq.y * 450) / 100;
            const endX = (loc.x * 800) / 100;
            const endY = (loc.y * 450) / 100;

            const isSelected = activeLocation?.name === loc.name;

            // Draw a high-tech arched path
            const dx = endX - startX;
            const cx = startX + dx / 2;
            const cy = Math.min(startY, endY) - Math.abs(dx) * 0.15 - 30; // arch height

            const pathId = `telemetry-arc-${idx}`;
            const dPath = `M ${startX} ${startY} Q ${cx} ${cy} ${endX} ${endY}`;

            const color = getRiskColor(loc.risk);

            return (
              <g key={`arc-${idx}`} className="transition-opacity duration-300">
                {/* Arc line */}
                <path
                  id={pathId}
                  d={dPath}
                  fill="none"
                  stroke={color}
                  strokeWidth={isSelected ? '2' : '0.75'}
                  strokeDasharray={isSelected ? 'none' : '4,3'}
                  className={isSelected ? 'opacity-80' : 'opacity-25'}
                />

                {/* Packet pulse traversing towards central HQ */}
                <circle r={isSelected ? '3.5' : '2'} fill={color} filter="url(#map-glow)">
                  <animateMotion dur={isSelected ? '2s' : '4s'} repeatCount="indefinite">
                    <mpath href={`#${pathId}`} />
                  </animateMotion>
                </circle>
              </g>
            );
          })}

          {/* Draw locations as radar target sweeps */}
          {locations.map((loc, idx) => {
            const px = (loc.x * 800) / 100;
            const py = (loc.y * 450) / 100;
            const isHQ = idx === 0;
            const isSelected = activeLocation?.name === loc.name;
            const color = getRiskColor(loc.risk);

            return (
              <g key={`loc-${idx}`} className="cursor-pointer group">
                {/* Outer pinging alert circle */}
                <circle
                  cx={px}
                  cy={py}
                  r={isHQ ? 16 : isSelected ? 14 : 8}
                  fill="none"
                  stroke={color}
                  strokeWidth="1.5"
                  className={isSelected || isHQ ? 'animate-ping opacity-60' : 'opacity-40'}
                  style={{ animationDuration: isHQ ? '3s' : '2s' }}
                />

                {/* Inner target circle */}
                <circle
                  cx={px}
                  cy={py}
                  r={isHQ ? 6 : isSelected ? 5.5 : 4}
                  fill={color}
                  className="shadow-lg"
                  filter="url(#map-glow)"
                />

                {/* HQ logo or standard node indicator */}
                {isHQ ? (
                  <foreignObject x={px - 8} y={py - 24} width="16" height="16" className="pointer-events-none">
                    <Shield size={16} className="text-brand-primary" />
                  </foreignObject>
                ) : null}

                {/* Hover details cards */}
                <g className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <rect
                    x={px + 12}
                    y={py - 30}
                    width="160"
                    height="50"
                    rx="8"
                    fill="rgba(15, 23, 42, 0.95)"
                    stroke="rgba(51, 65, 85, 0.8)"
                    strokeWidth="1"
                  />
                  <text x={px + 20} y={py - 14} fill="#E2E8F0" fontSize="10" fontWeight="bold" fontFamily="monospace">
                    {loc.name.split(' (')[0]}
                  </text>
                  <text x={px + 20} y={py} fill={isHQ ? '#60A5FA' : '#94A3B8'} fontSize="9" fontFamily="monospace">
                    {isHQ ? 'Security Command HQ' : `Threat Index: ${loc.risk}/100`}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>

        {/* Selected Alert overlay details box (Absolute layout) */}
        {activeAlert && activeLocation && (
          <div className="absolute bottom-4 left-4 right-4 glass-panel p-3 border-brand-critical/30 rounded-lg flex items-center justify-between animate-fadeIn">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-critical opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-critical"></span>
              </span>
              <div>
                <span className="text-slate-400 text-[10px] uppercase font-semibold font-mono">Live Threat Node:</span>
                <h4 className="text-xs font-bold text-white font-mono">{activeAlert.location} | {activeAlert.ip}</h4>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <span className="text-slate-500 text-[9px] block font-mono">Risk Level:</span>
                <span className="text-brand-critical text-xs font-bold font-mono">{activeAlert.riskScore}/100</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
