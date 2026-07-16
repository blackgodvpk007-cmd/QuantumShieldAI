import React, { useState, useRef } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { UploadCloud, File, AlertTriangle, ShieldCheck, Loader2, Download, BarChart2, PieChart as PieChartIcon } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface PredictionResult {
  total_records: number;
  fraud_count: number;
  normal_count: number;
  fraud_percentage: number;
  predictions: any[];
  high_risk_users: any[];
  type_distribution: Record<string, number>;
}

export const UploadDataset: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [error, setError] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setError('');
    setResult(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload-dataset', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Upload failed');
      } else {
        setResult(data);
      }
    } catch (err) {
      setError('Connection to backend failed');
    } finally {
      setLoading(false);
    }
  };

  const COLORS = ['#10B981', '#EF4444'];

  const exportCSV = () => {
    if (!result) return;
    let csv = "ID,User ID,Amount,Type,Risk Score,Status\n";
    result.predictions.forEach(p => {
      csv += `${p.id},${p.user_id},${p.amount},${p.transaction_type},${p.risk_score},${p.status}\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'predictions.csv';
    a.click();
  };

  return (
    <div className="space-y-6">
      {!result && (
        <Card className="p-8">
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            className="border-2 border-dashed border-slate-700 hover:border-brand-primary/50 transition-colors rounded-xl p-12 text-center cursor-pointer flex flex-col items-center justify-center bg-slate-900/40"
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept=".csv"
              onChange={handleFileChange}
            />
            {file ? (
              <>
                <File size={48} className="text-brand-primary mb-4" />
                <h3 className="text-lg font-bold text-white mb-2 font-mono">{file.name}</h3>
                <p className="text-xs text-slate-400 font-mono">{(file.size / 1024).toFixed(2)} KB</p>
                <div className="mt-6 flex gap-4 w-full max-w-sm">
                   <Button onClick={(e) => { e.stopPropagation(); setFile(null); }} variant="secondary" className="flex-1">Clear</Button>
                   <Button onClick={(e) => { e.stopPropagation(); handleUpload(); }} className="flex-1" disabled={loading}>
                     {loading ? <Loader2 className="animate-spin" size={16} /> : 'Run Analysis'}
                   </Button>
                </div>
              </>
            ) : (
              <>
                <UploadCloud size={48} className="text-slate-500 mb-4" />
                <h3 className="text-lg font-bold text-white mb-2 font-mono">Upload Dataset for Batch ML Prediction</h3>
                <p className="text-sm text-slate-400 mb-6 font-mono">Drag and drop your transaction .csv file here, or click to browse</p>
                <Button variant="secondary" className="font-mono text-xs"><UploadCloud size={14} className="mr-2"/> Browse Files</Button>
              </>
            )}
          </div>
          {error && (
            <div className="mt-4 p-4 bg-brand-critical/10 border border-brand-critical/30 rounded-xl text-brand-critical text-sm font-mono flex items-center gap-2">
              <AlertTriangle size={16} /> {error}
            </div>
          )}
        </Card>
      )}

      {loading && !result && (
        <Card className="p-12 flex flex-col items-center justify-center">
           <Loader2 size={48} className="text-brand-primary animate-spin mb-4" />
           <h2 className="text-xl font-bold font-mono text-white mb-2">Analyzing Dataset</h2>
           <p className="text-slate-400 font-mono text-sm">Running ML inference on all records...</p>
        </Card>
      )}

      {result && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold font-mono text-white flex items-center gap-2">
              <BarChart2 className="text-brand-primary" /> Analysis Results
            </h2>
            <div className="flex gap-2">
               <Button onClick={() => setResult(null)} variant="secondary" className="text-xs font-mono">Upload Another</Button>
               <Button onClick={exportCSV} className="text-xs font-mono"><Download size={14} className="mr-2"/> Export CSV</Button>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-4 gap-4">
            <Card className="p-4 flex flex-col justify-center">
               <span className="text-slate-400 text-[10px] uppercase tracking-wider font-bold mb-1 font-mono">Total Records</span>
               <span className="text-2xl font-bold text-white font-mono">{result.total_records.toLocaleString()}</span>
            </Card>
            <Card className="p-4 flex flex-col justify-center">
               <span className="text-brand-success text-[10px] uppercase tracking-wider font-bold mb-1 font-mono">Normal Records</span>
               <span className="text-2xl font-bold text-brand-success font-mono">{result.normal_count.toLocaleString()}</span>
            </Card>
            <Card className="p-4 flex flex-col justify-center">
               <span className="text-brand-critical text-[10px] uppercase tracking-wider font-bold mb-1 font-mono">Fraud Records</span>
               <span className="text-2xl font-bold text-brand-critical font-mono">{result.fraud_count.toLocaleString()}</span>
            </Card>
            <Card className="p-4 flex flex-col justify-center">
               <span className="text-brand-warning text-[10px] uppercase tracking-wider font-bold mb-1 font-mono">Fraud Percentage</span>
               <span className="text-2xl font-bold text-brand-warning font-mono">{result.fraud_percentage}%</span>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase font-mono mb-4 flex items-center gap-2">
                 <PieChartIcon size={14} /> Normal vs Fraud
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Normal', value: result.normal_count },
                        { name: 'Fraud', value: result.fraud_count }
                      ]}
                      cx="50%" cy="50%"
                      innerRadius={60} outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      <Cell fill="#10B981" />
                      <Cell fill="#EF4444" />
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '8px' }}
                      itemStyle={{ fontFamily: 'monospace' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase font-mono mb-4 flex items-center gap-2">
                 <BarChart2 size={14} /> Transaction Types
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={Object.entries(result.type_distribution).map(([name, value]) => ({ name, value }))}>
                    <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip 
                      cursor={{ fill: '#334155', opacity: 0.4 }}
                      contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '8px' }}
                    />
                    <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>

          <Card className="p-0 overflow-hidden border border-brand-border">
            <div className="p-4 border-b border-brand-border flex items-center justify-between">
               <h3 className="text-xs font-bold text-white uppercase font-mono flex items-center gap-2">
                 <AlertTriangle size={14} className="text-brand-critical"/> Flagged Fraud Transactions (Top 50)
               </h3>
               <Badge type="critical">{result.fraud_count} Total</Badge>
            </div>
            <div className="overflow-x-auto max-h-96">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-900/80 sticky top-0 backdrop-blur-md">
                  <tr>
                    <th className="p-3 text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">ID</th>
                    <th className="p-3 text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">User</th>
                    <th className="p-3 text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">Amount</th>
                    <th className="p-3 text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">Type</th>
                    <th className="p-3 text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">Risk Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {result.predictions.filter(p => p.status === 'Fraud').slice(0, 50).map(txn => (
                    <tr key={txn.id} className="hover:bg-slate-800/50 transition-colors">
                      <td className="p-3 text-xs font-mono text-slate-300">{txn.id}</td>
                      <td className="p-3 text-xs font-mono text-brand-primary">{txn.user_id}</td>
                      <td className="p-3 text-xs font-mono font-bold text-white">₹{txn.amount.toLocaleString()}</td>
                      <td className="p-3 text-xs font-mono text-slate-300">{txn.transaction_type}</td>
                      <td className="p-3">
                         <div className="flex items-center gap-2">
                            <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                              <div className="h-full bg-brand-critical" style={{ width: `${txn.risk_score}%` }}></div>
                            </div>
                            <span className="text-xs font-mono font-bold text-brand-critical">{txn.risk_score}%</span>
                         </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};
