
import React, { useState } from 'react';
import { 
  Terminal, AlertTriangle, Info, Clock, 
  Trash2, Filter, ChevronDown, CheckCircle,
  Hash, Search, Sparkles, X
} from 'lucide-react';
import { Project } from '../../types';
import { explainError } from '../../services/gemini';

interface LogsTabProps {
  project: Project;
}

const LogsTab: React.FC<LogsTabProps> = ({ project }) => {
  const [filter, setFilter] = useState<'all' | 'error' | 'info'>('all');
  const [explainingId, setExplainingId] = useState<string | null>(null);
  const [explanations, setExplanations] = useState<Record<string, string>>({});

  const logs = [
    { id: 'l1', level: 'error', time: '12:45:01', cmd: 'pnpm dev', message: 'Error: Cannot find module "@tanstack/react-query"', fingerprint: 'ERR_MODULE_NOT_FOUND', count: 12 },
    { id: 'l2', level: 'info', time: '12:44:50', cmd: 'pnpm dev', message: 'Vite v5.1.0 ready in 150ms' },
    { id: 'l3', level: 'error', time: '11:20:15', cmd: 'pnpm build', message: 'FATAL ERROR: Ineffective mark-compacts near heap limit Allocation failed', fingerprint: 'OOM_NODE', count: 2 },
    { id: 'l4', level: 'info', time: '10:05:00', cmd: 'pnpm test', message: 'All tests passed (45 suites)' },
  ].filter(l => filter === 'all' || l.level === filter);

  const handleExplain = async (log: any) => {
    if (explanations[log.id]) {
      setExplainingId(log.id === explainingId ? null : log.id);
      return;
    }

    setExplainingId(log.id);
    const explanation = await explainError(log.message, project.name);
    setExplanations(prev => ({ ...prev, [log.id]: explanation }));
  };

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-lg">
            <button 
              onClick={() => setFilter('all')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${filter === 'all' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}
            >
              All Logs
            </button>
            <button 
              onClick={() => setFilter('error')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${filter === 'error' ? 'bg-white shadow-sm text-red-600' : 'text-gray-500'}`}
            >
              Errors
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Filter logs..."
              className="pl-8 pr-4 py-1.5 bg-gray-50 border border-gray-100 rounded-lg text-xs outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-500 hover:bg-gray-100 rounded-lg transition-colors">
          <Trash2 className="w-3.5 h-3.5" />
          Clear Log
        </button>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar bg-gray-950 rounded-2xl border border-gray-800 shadow-2xl p-6 font-mono text-[13px] leading-relaxed">
        <div className="flex items-center gap-2 text-gray-500 mb-6 pb-2 border-b border-gray-800">
          <Terminal className="w-4 h-4" />
          <span>Interactive Shell Session - {project.name}</span>
        </div>
        
        <div className="space-y-4">
          {logs.map(log => (
            <div key={log.id} className="space-y-3">
              <div className={`flex items-start gap-4 p-3 rounded-xl transition-colors ${
                log.level === 'error' ? 'bg-red-500/5 hover:bg-red-500/10 border border-red-500/20' : 'bg-transparent hover:bg-white/5 border border-transparent'
              }`}>
                <div className="flex flex-col items-center shrink-0 w-12 text-[10px] text-gray-500">
                  <span>{log.time}</span>
                  <span className="mt-1 uppercase tracking-tighter opacity-50">{log.cmd}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    {log.level === 'error' ? <AlertTriangle className="w-3.5 h-3.5 text-red-500" /> : <Info className="w-3.5 h-3.5 text-blue-500" />}
                    <span className={`font-bold uppercase tracking-widest text-[10px] ${log.level === 'error' ? 'text-red-500' : 'text-blue-500'}`}>
                      {log.level}
                    </span>
                    {log.fingerprint && (
                      <span className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-gray-800 text-gray-400 text-[10px]">
                        <Hash className="w-2.5 h-2.5" />
                        {log.fingerprint}
                      </span>
                    )}
                    {log.count && (
                      <span className="ml-auto text-xs text-gray-600">Seen {log.count}x</span>
                    )}
                  </div>
                  <p className={`${log.level === 'error' ? 'text-red-200' : 'text-gray-200'} whitespace-pre-wrap break-all`}>
                    {log.message}
                  </p>
                  {log.level === 'error' && (
                    <div className="mt-3 flex gap-3">
                      <button 
                        onClick={() => handleExplain(log)}
                        className={`flex items-center gap-1.5 text-[11px] font-bold ${explainingId === log.id ? 'text-purple-400' : 'text-blue-400 hover:text-blue-300'} underline decoration-blue-400/30 underline-offset-4 transition-colors`}
                      >
                        <Sparkles className={`w-3 h-3 ${explainingId === log.id && !explanations[log.id] ? 'animate-spin' : ''}`} />
                        {explainingId === log.id && !explanations[log.id] ? 'Analyzing...' : explanations[log.id] ? 'Hide AI Analysis' : 'Explain with Gemini'}
                      </button>
                      <button className="text-[11px] font-bold text-emerald-400 hover:text-emerald-300 underline decoration-emerald-400/30 underline-offset-4">
                        Mark Resolved
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* AI Explanation Drawer */}
              {explainingId === log.id && explanations[log.id] && (
                <div className="mx-4 ml-16 p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl animate-in slide-in-from-top-2 duration-300">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                      <span className="text-[10px] font-black text-purple-400 uppercase tracking-widest">Gemini Insight</span>
                    </div>
                    <button onClick={() => setExplainingId(null)} className="text-purple-400 hover:text-purple-300">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                  <p className="text-sm text-purple-100/90 leading-relaxed font-sans">
                    {explanations[log.id]}
                  </p>
                </div>
              )}
            </div>
          ))}
          <div className="flex items-center gap-2 py-4 animate-pulse">
            <span className="text-gray-700">❯</span>
            <div className="w-2 h-4 bg-blue-500/50" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogsTab;
