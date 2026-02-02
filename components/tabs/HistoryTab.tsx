
import React from 'react';
import { History, Milestone, Zap, GitBranch, Camera, Clock } from 'lucide-react';
import { Project } from '../../types';

interface HistoryTabProps {
  project: Project;
}

const HistoryTab: React.FC<HistoryTabProps> = ({ project }) => {
  const events = [
    ...(project.history || []).map(h => ({ ...h, eventType: 'history' })),
    ...(project.snapshots || []).map(s => ({ ...s, eventType: 'snapshot', title: 'Snapshot', rationale: s.summary }))
  ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return (
    <div className="max-w-4xl animate-in slide-in-from-bottom-2 duration-300">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="font-bold text-xl">Knowledge Spine</h3>
          <p className="text-sm text-gray-500">History of pivots, decisions, and milestones.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold hover:bg-gray-50 transition-all">
          <Camera className="w-4 h-4" />
          <span>New Snapshot</span>
        </button>
      </div>

      <div className="relative ml-4 before:absolute before:left-0 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
        {events.length === 0 && (
          <div className="pl-8 py-12 text-gray-400">
            <History className="w-12 h-12 mb-4 opacity-10" />
            <p className="text-sm font-medium">Spine is empty</p>
            <p className="text-xs mt-1">Record your first major project decision</p>
          </div>
        )}

        {events.map((event, idx) => (
          <div key={event.id} className="relative pl-10 mb-10 last:mb-0">
            <div className={`absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-white border-2 z-10 ${
              event.eventType === 'snapshot' ? 'border-blue-500' : 
              (event as any).type === 'pivot' ? 'border-red-500' : 'border-emerald-500'
            }`} />
            
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-3">
                <span className={`text-[10px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded ${
                  event.eventType === 'snapshot' ? 'bg-blue-50 text-blue-600' : 
                  (event as any).type === 'pivot' ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'
                }`}>
                  {(event as any).type || 'Snapshot'}
                </span>
                <span className="text-xs text-gray-300 flex items-center gap-1 font-medium">
                  <Clock className="w-3 h-3" />
                  {event.timestamp}
                </span>
              </div>
              <h4 className="font-bold text-gray-900 mt-1">{(event as any).title || 'Project Milestone'}</h4>
              <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm mt-2 group hover:border-blue-200 transition-colors">
                <p className="text-sm text-gray-600 leading-relaxed italic">
                  "{(event as any).rationale || (event as any).summary}"
                </p>
                {(event as any).version && (
                  <div className="mt-3 flex items-center gap-2 text-[10px] font-bold text-gray-400">
                    <GitBranch className="w-3 h-3" />
                    <span>Version Tag: {(event as any).version}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryTab;
