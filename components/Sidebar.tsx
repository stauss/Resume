
import React from 'react';
import { 
  Activity, PauseCircle, AlertCircle, Archive, 
  LayoutGrid, Clock, Plus, Zap, Star
} from 'lucide-react';
import { Project, ProjectStatus } from '../types';

interface SidebarProps {
  activeFilter: string;
  setActiveFilter: (id: string) => void;
  onNewProject: () => void;
  projects: Project[];
}

const Sidebar: React.FC<SidebarProps> = ({ activeFilter, setActiveFilter, onNewProject, projects }) => {
  const counts = {
    all: projects.length,
    active: projects.filter(p => p.status === ProjectStatus.ACTIVE).length,
    paused: projects.filter(p => p.status === ProjectStatus.PAUSED).length,
    blocked: projects.filter(p => p.status === ProjectStatus.BLOCKED).length,
    archived: projects.filter(p => p.status === ProjectStatus.ARCHIVED).length,
    attention: projects.filter(p => p.errorCount > 0 || p.hasFigmaChanges).length,
  };

  const navItems = [
    { id: 'all', label: 'All Projects', icon: LayoutGrid },
    { id: 'active', label: 'Active', icon: Activity, color: 'text-emerald-500' },
    { id: 'paused', label: 'Paused', icon: PauseCircle, color: 'text-amber-500' },
    { id: 'blocked', label: 'Blocked', icon: AlertCircle, color: 'text-red-500' },
    { id: 'archived', label: 'Archived', icon: Archive, color: 'text-gray-400' },
  ];

  const smartLists = [
    { id: 'recent', label: 'Recently Opened', icon: Clock },
    { id: 'attention', label: 'Needs Attention', icon: Zap, color: 'text-purple-500' },
    { id: 'favorites', label: 'Favorites', icon: Star, color: 'text-yellow-500' },
  ];

  return (
    <aside className="w-64 flex flex-col border-r border-gray-200 bg-white/50 mac-blur shrink-0 overflow-y-auto custom-scrollbar">
      <div className="p-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/30">
            <Zap className="w-5 h-5 text-white fill-current" />
          </div>
          <h1 className="font-bold text-lg tracking-tight">Project OS</h1>
        </div>
      </div>

      <nav className="px-3 flex-1">
        <div className="mb-6">
          <h2 className="px-3 mb-2 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Workspace</h2>
          <div className="space-y-0.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveFilter(item.id)}
                className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-sm transition-all duration-200 group ${
                  activeFilter === item.id 
                    ? 'bg-blue-600 text-white shadow-sm' 
                    : 'hover:bg-gray-100 text-gray-600'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <item.icon className={`w-4 h-4 ${activeFilter === item.id ? 'text-white' : item.color || 'text-gray-400'}`} />
                  <span className="font-medium">{item.label}</span>
                </div>
                {counts[item.id as keyof typeof counts] !== undefined && (
                  <span className={`text-xs px-1.5 py-0.5 rounded ${
                    activeFilter === item.id ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {counts[item.id as keyof typeof counts]}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h2 className="px-3 mb-2 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Smart Lists</h2>
          <div className="space-y-0.5">
            {smartLists.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveFilter(item.id)}
                className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-sm transition-all duration-200 ${
                  activeFilter === item.id 
                    ? 'bg-blue-600 text-white shadow-sm' 
                    : 'hover:bg-gray-100 text-gray-600'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <item.icon className={`w-4 h-4 ${activeFilter === item.id ? 'text-white' : item.color || 'text-gray-400'}`} />
                  <span className="font-medium">{item.label}</span>
                </div>
                {counts[item.id as keyof typeof counts] !== undefined && (
                  <span className={`text-xs px-1.5 py-0.5 rounded ${
                    activeFilter === item.id ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {counts[item.id as keyof typeof counts]}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <div className="p-4 border-t border-gray-100 bg-gray-50/50">
        <button className="flex items-center gap-3 px-3 py-2 w-full hover:bg-white rounded-lg transition-colors group">
          <div className="w-8 h-8 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center text-blue-600 font-bold text-xs">
            JD
          </div>
          <div className="flex-1 text-left">
            <p className="text-xs font-semibold">John Developer</p>
            <p className="text-[10px] text-gray-400">Pro Plan</p>
          </div>
          <Plus className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
