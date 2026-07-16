import React, { useState, useEffect, useRef } from 'react';
import { useSecurity } from '../context/SecurityContext';
import { User, Cpu, Globe, ShoppingCart, UserCheck, CreditCard } from 'lucide-react';

interface Node {
  id: string;
  label: string;
  type: 'customer' | 'device' | 'ip' | 'beneficiary' | 'merchant' | 'otherAccount';
  x: number;
  y: number;
}

interface Edge {
  from: string;
  to: string;
  status: 'normal' | 'suspicious' | 'blocked';
  label: string;
}

export const NetworkGraph: React.FC = () => {
  const { alerts, selectedAlertId } = useSecurity();
  
  // Find current alert
  const alert = alerts.find(a => a.id === selectedAlertId) || alerts[0];

  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [draggedNodeId, setDraggedNodeId] = useState<string | null>(null);

  const containerRef = useRef<SVGSVGElement | null>(null);

  // Sync graph with selected alert
  useEffect(() => {
    if (!alert) return;

    setNodes([
      { id: 'customer', label: `${alert.user} (Customer)`, type: 'customer', x: 120, y: 150 },
      { id: 'device', label: alert.device.split(' / ')[0] + ' (Device)', type: 'device', x: 260, y: 320 },
      { id: 'ip', label: `${alert.ip} (IP Address)`, type: 'ip', x: 420, y: 150 },
      { id: 'beneficiary', label: `${alert.beneficiary} (Beneficiary)`, type: 'beneficiary', x: 580, y: 320 },
      { id: 'merchant', label: `${alert.merchant} (Merchant)`, type: 'merchant', x: 740, y: 150 },
      { id: 'otherAccount', label: `Acc: ${alert.account} (Target)`, type: 'otherAccount', x: 890, y: 320 },
    ]);

    setEdges([
      { from: 'customer', to: 'device', status: 'suspicious', label: 'Auth Session' },
      { from: 'device', to: 'ip', status: 'suspicious', label: 'Traffic Origin' },
      { from: 'ip', to: 'beneficiary', status: 'blocked', label: 'Direct Transfer' },
      { from: 'beneficiary', to: 'merchant', status: 'blocked', label: 'Settlement' },
      { from: 'merchant', to: 'otherAccount', status: 'normal', label: 'Clearing Route' },
    ]);
  }, [alert]);

  const handleMouseDown = (nodeId: string) => {
    setDraggedNodeId(nodeId);
    const node = nodes.find(n => n.id === nodeId);
    if (node) setSelectedNode(node);
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!draggedNodeId || !containerRef.current) return;

    // Get SVG coordinates
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Bound values inside SVG container
    const boundedX = Math.max(50, Math.min(rect.width - 50, x));
    const boundedY = Math.max(50, Math.min(rect.height - 50, y));

    setNodes(prevNodes =>
      prevNodes.map(node =>
        node.id === draggedNodeId ? { ...node, x: boundedX, y: boundedY } : node
      )
    );
  };

  const handleMouseUp = () => {
    setDraggedNodeId(null);
  };

  const getNodeIcon = (type: Node['type']) => {
    const size = 20;
    switch (type) {
      case 'customer': return <User size={size} className="text-blue-400" />;
      case 'device': return <Cpu size={size} className="text-cyan-400" />;
      case 'ip': return <Globe size={size} className="text-purple-400" />;
      case 'beneficiary': return <UserCheck size={size} className="text-emerald-400" />;
      case 'merchant': return <ShoppingCart size={size} className="text-amber-400" />;
      case 'otherAccount': return <CreditCard size={size} className="text-red-400" />;
    }
  };

  const getNodeGlowClass = (type: Node['type']) => {
    switch (type) {
      case 'customer': return 'shadow-[0_0_15px_rgba(37,99,235,0.4)] border-blue-500/50 bg-blue-950/80';
      case 'device': return 'shadow-[0_0_15px_rgba(6,182,212,0.4)] border-cyan-500/50 bg-cyan-950/80';
      case 'ip': return 'shadow-[0_0_15px_rgba(168,85,247,0.4)] border-purple-500/50 bg-purple-950/80';
      case 'beneficiary': return 'shadow-[0_0_15px_rgba(16,185,129,0.4)] border-emerald-500/50 bg-emerald-950/80';
      case 'merchant': return 'shadow-[0_0_15px_rgba(245,158,11,0.4)] border-amber-500/50 bg-amber-950/80';
      case 'otherAccount': return 'shadow-[0_0_15px_rgba(239,68,68,0.4)] border-red-500/50 bg-red-950/80';
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-4 border-b border-brand-border pb-3">
        <div>
          <h3 className="text-sm font-semibold tracking-wider uppercase text-slate-300">
            Interactive Investigation Graph
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Click and drag nodes to adjust forensic topology layout. Note threat routing vectors.
          </p>
        </div>
        <div className="flex gap-4 text-xs font-mono">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-0.5 bg-brand-primary block glow-path" />
            <span className="text-slate-400">Auth</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-0.5 bg-brand-warning block glow-path-success" />
            <span className="text-slate-400">Suspicious</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-0.5 bg-brand-critical block glow-path-critical" />
            <span className="text-slate-400">Blocked Vector</span>
          </div>
        </div>
      </div>

      <div className="flex-1 relative rounded-xl border border-brand-border bg-slate-950/50 overflow-hidden min-h-[420px]">
        {/* SVG connection lines and animateMotion pulses */}
        <svg
          ref={containerRef}
          className="w-full h-full cursor-grab active:cursor-grabbing"
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <defs>
            <filter id="glow-filter" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Grid Background Lines */}
          <g className="opacity-10">
            {Array.from({ length: 20 }).map((_, i) => (
              <line key={`x-${i}`} x1={i * 50} y1={0} x2={i * 50} y2={600} stroke="#334155" strokeWidth="0.5" />
            ))}
            {Array.from({ length: 12 }).map((_, i) => (
              <line key={`y-${i}`} x1={0} y1={i * 50} x2={1000} y2={i * 50} stroke="#334155" strokeWidth="0.5" />
            ))}
          </g>

          {/* Connection paths */}
          {edges.map((edge, index) => {
            const fromNode = nodes.find(n => n.id === edge.from);
            const toNode = nodes.find(n => n.id === edge.to);
            if (!fromNode || !toNode) return null;

            const pathId = `path-${edge.from}-${edge.to}`;
            
            // Draw clean curves/beziers instead of standard lines for an organic premium feel
            const dx = toNode.x - fromNode.x;
            const cx1 = fromNode.x + dx * 0.5;
            const cy1 = fromNode.y;
            const cx2 = fromNode.x + dx * 0.5;
            const cy2 = toNode.y;

            const dPath = `M ${fromNode.x} ${fromNode.y} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${toNode.x} ${toNode.y}`;

            let strokeColor = '#334155';
            let flowColor = '#60A5FA';
            let pathGlow = 'glow-path';

            if (edge.status === 'suspicious') {
              strokeColor = '#F59E0B';
              flowColor = '#FBBF24';
              pathGlow = 'glow-path';
            } else if (edge.status === 'blocked') {
              strokeColor = '#EF4444';
              flowColor = '#F87171';
              pathGlow = 'glow-path-critical';
            } else if (edge.status === 'normal') {
              strokeColor = '#10B981';
              flowColor = '#34D399';
              pathGlow = 'glow-path-success';
            }

            return (
              <g key={`edge-${index}`}>
                {/* Back shadow path */}
                <path
                  d={dPath}
                  stroke={strokeColor}
                  strokeWidth="6"
                  fill="none"
                  className="opacity-10"
                />
                {/* Main line path */}
                <path
                  id={pathId}
                  d={dPath}
                  stroke={strokeColor}
                  strokeWidth="2"
                  fill="none"
                  className={pathGlow}
                />

                {/* Text along paths */}
                <path id={`text-path-${index}`} d={dPath} fill="none" />
                <text className="text-[9px] fill-slate-500 font-mono" dy="-5" textAnchor="middle">
                  <textPath href={`#text-path-${index}`} startOffset="50%">
                    {edge.label}
                  </textPath>
                </text>

                {/* Animated light pulse travelling between nodes */}
                <circle r="4.5" fill={flowColor} filter="url(#glow-filter)">
                  <animateMotion dur="2.8s" repeatCount="indefinite">
                    <mpath href={`#${pathId}`} />
                  </animateMotion>
                </circle>
              </g>
            );
          })}

          {/* HTML node overlay for rendering rich icons and texts */}
        </svg>

        {/* Floating nodes overlay */}
        {nodes.map(node => (
          <div
            key={node.id}
            className={`absolute flex flex-col items-center select-none cursor-grab active:cursor-grabbing group`}
            style={{
              left: node.x - 30, // center offset (node width/2)
              top: node.y - 30,
              transform: 'translate3d(0, 0, 0)',
            }}
            onMouseDown={() => handleMouseDown(node.id)}
          >
            {/* Glowing circle container */}
            <div
              className={`w-14 h-14 rounded-xl border flex items-center justify-center transition-transform group-hover:scale-110 duration-200 ${getNodeGlowClass(
                node.type
              )}`}
            >
              {getNodeIcon(node.type)}
            </div>

            {/* Floating label */}
            <div className="absolute top-16 whitespace-nowrap bg-slate-900/90 border border-slate-700/80 px-2 py-0.5 rounded text-[10px] text-slate-300 font-mono tracking-tight pointer-events-none group-hover:bg-slate-950">
              {node.label}
            </div>
          </div>
        ))}
      </div>

      {/* Node Inspector Details Panel */}
      {selectedNode && (
        <div className="mt-4 p-4 rounded-xl border border-brand-border bg-slate-900/60 flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-slate-800 border border-slate-700">
              {getNodeIcon(selectedNode.type)}
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white font-mono">{selectedNode.label}</h4>
              <p className="text-xs text-slate-400">
                Type: <span className="uppercase text-slate-300 font-semibold">{selectedNode.type}</span> | Active Forensic Node
              </p>
            </div>
          </div>
          <div className="text-right font-mono text-xs">
            <span className="text-slate-500">Node Status:</span>{' '}
            <span className="text-brand-success font-semibold glow-text-success">SYNCHRONIZED</span>
          </div>
        </div>
      )}
    </div>
  );
};
