import React, { useState } from 'react';
import { Cpu, Activity, Zap, FileText, Play } from 'lucide-react';
import { ManualTesting } from './fraud-predictor/ManualTesting';
import { UploadDataset } from './fraud-predictor/UploadDataset';
import { LiveSimulation } from './fraud-predictor/LiveSimulation';
import { motion, AnimatePresence } from 'framer-motion';

type TabMode = 'manual' | 'upload' | 'simulate';

export const FraudPredictor: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabMode>('manual');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-brand-border pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-white tracking-wide font-mono flex items-center gap-2">
            <Cpu className="text-brand-primary animate-pulse" size={22} />
            AI FRAUD PREDICTION ENGINE
          </h2>
          <p className="text-xs text-slate-500 font-mono mt-1">
            Real-time ML inference via QuantumShield backend API — Random Forest model.
          </p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-700 px-3 py-1 rounded-xl text-xs font-mono text-slate-400">
            <Activity size={12} className="text-brand-success animate-pulse" />
            BACKEND: http://localhost:5000
          </div>
          
          {/* Tabs */}
          <div className="flex bg-slate-900/50 p-1 rounded-lg border border-brand-border">
            <button
              onClick={() => setActiveTab('manual')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono font-bold transition-all ${
                activeTab === 'manual' ? 'bg-brand-primary text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Zap size={14} /> Manual Testing
            </button>
            <button
              onClick={() => setActiveTab('upload')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono font-bold transition-all ${
                activeTab === 'upload' ? 'bg-brand-primary text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              <FileText size={14} /> Upload Dataset
            </button>
            <button
              onClick={() => setActiveTab('simulate')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono font-bold transition-all ${
                activeTab === 'simulate' ? 'bg-brand-primary text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Play size={14} /> Live Simulation
            </button>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="min-h-[500px]">
        <AnimatePresence mode="wait">
          {activeTab === 'manual' && (
            <motion.div
              key="manual"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <ManualTesting />
            </motion.div>
          )}
          {activeTab === 'upload' && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <UploadDataset />
            </motion.div>
          )}
          {activeTab === 'simulate' && (
            <motion.div
              key="simulate"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <LiveSimulation />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
