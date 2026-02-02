
import React from 'react';
import { Play, Terminal, AlertCircle, FileEdit, Clock } from 'lucide-react';
import { Project, ProjectStatus, ProjectStage } from '../types';

interface ProjectListViewProps {
  projects: Project[];
  selectedProjectId: string | null;
  onSelect: (id: string) => void;
  onLaunch: (p: Project) => void;
}

const ProjectListView: React.FC<ProjectListViewProps> = ({ projects, selectedProjectId, onSelect, onLaunch }) => {
  if (projects.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-gray-400">
        <AlertCircle className="w-8 h-8 mb-2 opacity-20" />
        <p className="text-sm font-medium">No projects found</p>
        <p className="text-xs mt-1">Try a different search or filter</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar">
      <div className="divide-y divide-gray-100/60">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => onSelect(project.id)}
            className={`group p-4 cursor-pointer transition-all border-l-4 relative overflow-hidden ${
              selectedProjectId === project.id 
                ? 'bg-white border-blue-600 shadow-sm' 
                : 'bg-transparent border-transparent hover:bg-gray-50/80'
            }`}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="min-w-0 flex-1 pr-4">
                <h3 className={`font-semibold text-sm truncate ${
                  selectedProjectId === project.id ? 'text-blue-600' : 'text-gray-900'
                }`}>
                  {project.name}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                    project.status === ProjectStatus.ACTIVE ? 'bg-emerald-100 text-emerald-700' :
                    project.status === ProjectStatus.PAUSED ? 'bg-amber-100 text-amber-700' :
                    project.status === ProjectStatus.BLOCKED ? 'bg-red-100 text-red-700' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {project.status}
                  </span>
                  <span className="text-[10px] text-gray-400 font-medium">
                    {project.stage}
                  </span>
                </div>
              </div>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={(e) => { e.stopPropagation(); onLaunch(project); }}
                  className="p-1.5 bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100"
                  title="Launch"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                </button>
              </div>
            </div>
            
            <div className="flex items-center justify-between text-[11px] text-gray-400">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3 h-3" />
                <span>{project.lastActivity}</span>
              </div>
              <div className="flex items-center gap-2">
                {project.errorCount > 0 && (
                  <div className="flex items-center gap-0.5 text-red-500 font-medium">
                    <AlertCircle className="w-3 h-3" />
                    <span>{project.errorCount}</span>
                  </div>
                )}
                {project.hasFigmaChanges && (
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" title="Figma Updates" />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectListView;
