
import React, { useState, useEffect } from 'react';
import { 
  Sparkles, ChevronRight, CheckCircle2, 
  ExternalLink, File, Folder, Link2, 
  Clock, GitBranch, ArrowRight,
  // Fix: Added missing icon imports
  Terminal, FileText, Activity
} from 'lucide-react';
import { Project } from '../../types';
import { summarizeProject } from '../../services/gemini';

interface OverviewTabProps {
  project: Project;
}

const OverviewTab: React.FC<OverviewTabProps> = ({ project }) => {
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const fetchSummary = async () => {
    setLoadingAi(true);
    const summary = await summarizeProject(project.name, project.runbook);
    setAiSummary(summary);
    setLoadingAi(false);
  };

  return (
    <div className="grid grid-cols-3 gap-8 max-w-7xl">
      <div className="col-span-2 space-y-8">
        {/* Runbook Summary */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg">Runbook Snippet</h3>
            <button 
              onClick={fetchSummary}
              disabled={loadingAi}
              className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-full transition-all"
            >
              <Sparkles className={`w-3 h-3 ${loadingAi ? 'animate-spin' : ''}`} />
              <span>{loadingAi ? 'AI Thinking...' : 'AI Summary'}</span>
            </button>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">
            {aiSummary || project.runbook}
          </p>
        </section>

        {/* Next Steps */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-lg mb-4">Immediate Next Steps</h3>
          <div className="space-y-3">
            {project.nextSteps.map((step, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl group hover:bg-blue-50/50 transition-colors">
                <CheckCircle2 className="w-5 h-5 text-gray-300 group-hover:text-blue-500 transition-colors mt-0.5 shrink-0" />
                <span className="text-sm font-medium text-gray-700">{step}</span>
              </div>
            ))}
            <button className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-gray-400 hover:text-gray-600 transition-colors">
              <Plus className="w-4 h-4" />
              <span>Add custom step</span>
            </button>
          </div>
        </section>

        {/* Activity Timeline */}
        <section>
          <h3 className="font-bold text-lg mb-4">Recent Activity</h3>
          <div className="space-y-6 relative ml-4 before:absolute before:left-0 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
            {[
              { type: 'commit', user: 'You', action: 'pushed to main', detail: 'feat: add analytics dashboard', time: '2h ago', icon: GitBranch, color: 'text-purple-500' },
              { type: 'log', user: 'System', action: 'dev build completed', detail: 'Build successful in 4.2s', time: '1h ago', icon: Terminal, color: 'text-emerald-500' },
              { type: 'note', user: 'You', action: 'added a note', detail: 'anchored on App.tsx', time: 'Yesterday', icon: FileText, color: 'text-blue-500' }
            ].map((item, idx) => (
              <div key={idx} className="relative pl-8">
                <div className={`absolute left-[-6px] top-1 w-3 h-3 rounded-full bg-white border-2 border-gray-200 z-10`} />
                <div className="flex flex-col">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-bold">{item.user}</span>
                    <span className="text-sm text-gray-400">{item.action}</span>
                    <span className="text-xs text-gray-300 ml-auto">{item.time}</span>
                  </div>
                  <div className="bg-gray-50/80 rounded-lg p-3 border border-gray-100 flex items-center gap-3">
                    <item.icon className={`w-4 h-4 ${item.color}`} />
                    <span className="text-xs font-medium text-gray-600 italic">{item.detail}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="space-y-6">
        {/* Attachments */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg">Attachments</h3>
            <button className="p-1 hover:bg-gray-100 rounded">
              <Plus className="w-4 h-4 text-gray-400" />
            </button>
          </div>
          <div className="space-y-2">
            {project.attachments.map(att => (
              <button key={att.id} className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-gray-50 group transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 group-hover:bg-blue-100 group-hover:text-blue-500 transition-colors">
                    {att.type === 'folder' ? <Folder className="w-4 h-4" /> : att.type === 'url' ? <Link2 className="w-4 h-4" /> : <File className="w-4 h-4" />}
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-gray-700">{att.name}</p>
                    <p className="text-[10px] text-gray-400 truncate w-32">{att.path}</p>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
            {project.attachments.length === 0 && (
              <div className="py-4 text-center text-gray-300">
                <p className="text-xs">No attachments linked yet</p>
              </div>
            )}
          </div>
        </section>

        {/* Dev Stats Card */}
        <section className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-xl shadow-blue-500/20">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Quick Stats
          </h3>
          <div className="space-y-4">
            <div>
              <p className="text-[10px] uppercase font-bold text-blue-100/70 tracking-wider">Active Sessions</p>
              <p className="text-2xl font-bold">124 hrs</p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-blue-100/70 tracking-wider">Commit Velocity</p>
              <p className="text-2xl font-bold">8.4 / wk</p>
            </div>
            <div className="pt-4 border-t border-white/10 mt-2">
              <button className="flex items-center gap-2 text-xs font-bold text-white/80 hover:text-white transition-colors group">
                View Full Analytics
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

const Plus: React.FC<{className?: string}> = ({className}) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);

export default OverviewTab;
