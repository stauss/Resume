
import React, { useState } from 'react';
import { 
  Play, Square, Terminal, Monitor, 
  FolderOpen, Github, ExternalLink,
  MessageSquare, FileText, BarChart3, 
  History, Settings, MoreVertical,
  ChevronRight, Circle, Info, Zap,
  // Fix: Added missing icon imports
  Activity, CheckCircle2
} from 'lucide-react';
import { Project, ProjectStatus, ProjectStage } from '../types';
import OverviewTab from './tabs/OverviewTab';
import RunbookTab from './tabs/RunbookTab';
import LogsTab from './tabs/LogsTab';
import AnalyticsTab from './tabs/AnalyticsTab';
import NotesTab from './tabs/NotesTab';
import HistoryTab from './tabs/HistoryTab';

interface ProjectDetailViewProps {
  project: Project;
  onStatusChange: (id: string, status: ProjectStatus) => void;
  onLaunch: (p: Project) => void;
}

const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({ project, onStatusChange, onLaunch }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'runbook' | 'logs' | 'notes' | 'history' | 'analytics'>('overview');
  const [isLaunching, setIsLaunching] = useState(false);

  const handleLaunchClick = () => {
    setIsLaunching(true);
    setTimeout(() => {
      setIsLaunching(false);
      onLaunch(project);
    }, 1200);
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: FileText },
    { id: 'runbook', label: 'Runbook', icon: Terminal },
    { id: 'logs', label: 'Logs', icon: Monitor },
    { id: 'notes', label: 'Notes', icon: MessageSquare },
    { id: 'history', label: 'History', icon: History },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Top Header */}
      <div className="p-8 pb-4 bg-white/40 border-b border-gray-200/60 sticky top-0 z-10 mac-blur">
        <div className="flex items-start justify-between mb-6">
          <div className="min-w-0">
            <div className="flex items-center gap-3 text-sm text-gray-400 mb-1">
              <span>{project.path}</span>
              <ChevronRight className="w-3 h-3" />
              <span>{project.ide}</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">{project.name}</h2>
            <div className="flex items-center gap-3 mt-3">
              <select 
                value={project.status}
                onChange={(e) => onStatusChange(project.id, e.target.value as ProjectStatus)}
                className="bg-gray-100 hover:bg-gray-200 border-none rounded-full px-3 py-1 text-xs font-semibold focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer transition-colors"
              >
                {Object.values(ProjectStatus).map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <select 
                value={project.stage}
                className="bg-blue-50 text-blue-700 hover:bg-blue-100 border-none rounded-full px-3 py-1 text-xs font-semibold focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer transition-colors"
                disabled
              >
                {Object.values(ProjectStage).map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div className="flex flex-col items-end gap-3">
            <button 
              onClick={handleLaunchClick}
              disabled={isLaunching}
              className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold text-lg shadow-xl shadow-blue-500/30 transition-all active:scale-95 ${
                isLaunching ? 'bg-blue-400 cursor-wait' : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {isLaunching ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Launching...</span>
                </div>
              ) : (
                <>
                  <Play className="w-5 h-5 fill-current" />
                  <span>Launch Workspace</span>
                </>
              )}
            </button>
            <div className="flex items-center gap-2">
              <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200">
                <FolderOpen className="w-4 h-4" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200">
                <Github className="w-4 h-4" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Quick Dev Actions Bar */}
        <div className="flex items-center gap-3 bg-gray-50/80 p-1 rounded-xl w-fit border border-gray-100">
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-emerald-600 font-semibold rounded-lg shadow-sm border border-gray-200 hover:bg-emerald-50 transition-colors">
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span className="text-xs">Dev</span>
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-white text-gray-600 font-semibold rounded-lg transition-all text-xs">
            <Activity className="w-3.5 h-3.5" />
            <span>Build</span>
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-white text-gray-600 font-semibold rounded-lg transition-all text-xs">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Test</span>
          </button>
          <div className="w-px h-6 bg-gray-200 mx-1" />
          <button className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-red-50 text-red-500 font-semibold rounded-lg transition-all text-xs">
            <Square className="w-3.5 h-3.5 fill-current" />
            <span>Kill Ports</span>
          </button>
        </div>

        {/* Tabs Navigation */}
        <nav className="flex items-center gap-6 mt-6">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 py-2 text-sm font-semibold border-b-2 transition-all ${
                activeTab === tab.id 
                  ? 'text-blue-600 border-blue-600' 
                  : 'text-gray-500 border-transparent hover:text-gray-700'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Detail Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
        {activeTab === 'overview' && <OverviewTab project={project} />}
        {activeTab === 'runbook' && <RunbookTab project={project} />}
        {activeTab === 'logs' && <LogsTab project={project} />}
        {activeTab === 'analytics' && <AnalyticsTab project={project} />}
        {activeTab === 'notes' && <NotesTab project={project} />}
        {activeTab === 'history' && <HistoryTab project={project} />}
      </div>
    </div>
  );
};

export default ProjectDetailView;
