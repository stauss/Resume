
import React, { useState, useMemo } from 'react';
import { 
  Search, Plus, LayoutGrid, List, Activity, 
  PauseCircle, AlertCircle, Archive, Clock, 
  Terminal, Monitor, FileText, CheckCircle2,
  FolderOpen, Github, ExternalLink, Play, Square,
  Settings, User, ChevronRight, MoreHorizontal,
  Box, Zap, MessageSquare, History, BarChart3,
  X, Filter
} from 'lucide-react';
import { MOCK_PROJECTS } from './data';
import { Project, ProjectStatus, ProjectStage } from './types';
import Sidebar from './components/Sidebar';
import ProjectListView from './components/ProjectListView';
import ProjectDetailView from './components/ProjectDetailView';
import Wizard from './components/Wizard';

const App: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(MOCK_PROJECTS[0].id);
  const [isWizardOpen, setIsWizardOpen] = useState(false);

  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      if (activeFilter === 'all') return matchesSearch;
      if (activeFilter === 'active') return matchesSearch && p.status === ProjectStatus.ACTIVE;
      if (activeFilter === 'paused') return matchesSearch && p.status === ProjectStatus.PAUSED;
      if (activeFilter === 'blocked') return matchesSearch && p.status === ProjectStatus.BLOCKED;
      if (activeFilter === 'archived') return matchesSearch && p.status === ProjectStatus.ARCHIVED;
      if (activeFilter === 'attention') return matchesSearch && (p.errorCount > 0 || p.hasFigmaChanges);
      return matchesSearch;
    });
  }, [projects, activeFilter, searchQuery]);

  const activeProject = useMemo(() => 
    projects.find(p => p.id === selectedProjectId) || null
  , [projects, selectedProjectId]);

  const handleLaunch = (project: Project) => {
    alert(`Launching Workspace for ${project.name}...\nIDE: ${project.ide}\nPath: ${project.path}`);
  };

  const handleStatusChange = (id: string, status: ProjectStatus) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, status } : p));
  };

  return (
    <div className="flex h-screen w-full bg-[#F5F5F7] text-[#1D1D1F] overflow-hidden select-none">
      {/* Sidebar */}
      <Sidebar 
        activeFilter={activeFilter} 
        setActiveFilter={setActiveFilter}
        onNewProject={() => setIsWizardOpen(true)}
        projects={projects}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header/Search Bar */}
        <header className="h-14 border-b border-gray-200/60 bg-white/70 mac-blur flex items-center px-6 justify-between shrink-0 sticky top-0 z-20">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search projects, files, commands..."
                className="w-full bg-gray-100/80 border-none rounded-lg py-1.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500/50 transition-all outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-md transition-colors">
              <Filter className="w-4 h-4" />
            </button>
            <div className="w-px h-4 bg-gray-200" />
            <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-sm active:scale-95">
              <Plus className="w-4 h-4" />
              <span>New</span>
            </button>
          </div>
        </header>

        <div className="flex-1 flex min-h-0">
          {/* Project List */}
          <div className={`flex flex-col border-r border-gray-200/60 bg-white/40 ${selectedProjectId ? 'w-80' : 'flex-1'} transition-all duration-300 shrink-0`}>
            <ProjectListView 
              projects={filteredProjects} 
              selectedProjectId={selectedProjectId}
              onSelect={setSelectedProjectId}
              onLaunch={handleLaunch}
            />
          </div>

          {/* Project Detail */}
          <div className="flex-1 overflow-hidden bg-white/20">
            {activeProject ? (
              <ProjectDetailView 
                project={activeProject} 
                onStatusChange={handleStatusChange}
                onLaunch={handleLaunch}
              />
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 animate-in fade-in zoom-in duration-300">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center">
                  <Box className="w-12 h-12 text-gray-200 mb-4" />
                  <p className="text-lg font-medium text-gray-600">No project selected</p>
                  <p className="text-sm mt-1">Select a project from the list to view details</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Modals */}
      {isWizardOpen && (
        <Wizard 
          onClose={() => setIsWizardOpen(false)} 
          onSave={(p) => {
            setProjects([p, ...projects]);
            setIsWizardOpen(false);
          }}
        />
      )}
    </div>
  );
};

export default App;
