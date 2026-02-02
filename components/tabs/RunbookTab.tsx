
import React from 'react';
import { 
  Play, Terminal, Server, Key, 
  HelpCircle, Settings, Edit3, Trash2, 
  Plus, Copy
} from 'lucide-react';
import { Project } from '../../types';

interface RunbookTabProps {
  project: Project;
}

const RunbookTab: React.FC<RunbookTabProps> = ({ project }) => {
  return (
    <div className="max-w-4xl space-y-8 animate-in slide-in-from-bottom-2 duration-300">
      <section className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-gray-50/30">
          <div className="flex items-center gap-3">
            <Terminal className="w-5 h-5 text-gray-400" />
            <h3 className="font-bold">Dev Commands</h3>
          </div>
          <button className="text-xs font-bold text-blue-600 flex items-center gap-1.5 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors">
            <Plus className="w-4 h-4" />
            <span>Add Command</span>
          </button>
        </div>
        <div className="divide-y divide-gray-50">
          {project.commands.map(cmd => (
            <div key={cmd.id} className="p-4 flex items-center justify-between group hover:bg-gray-50/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-gray-100 p-2.5 rounded-xl text-gray-500">
                  <Play className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-900">{cmd.name}</h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <code className="text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">{cmd.command}</code>
                    {cmd.port && (
                      <span className="flex items-center gap-1 text-[10px] text-blue-500 font-bold bg-blue-50 px-1.5 py-0.5 rounded">
                        <Server className="w-3 h-3" />
                        Port: {cmd.port}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-white rounded-lg transition-colors">
                  <Copy className="w-4 h-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-white rounded-lg transition-colors">
                  <Edit3 className="w-4 h-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-white rounded-lg transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
          {project.commands.length === 0 && (
            <div className="p-12 text-center text-gray-400">
              <Terminal className="w-12 h-12 mx-auto mb-4 opacity-10" />
              <p className="text-sm font-medium">No commands configured</p>
              <p className="text-xs mt-1">Add your scripts (pnpm dev, build, etc.) to get started</p>
            </div>
          )}
        </div>
      </section>

      <div className="grid grid-cols-2 gap-8">
        <section className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <Key className="w-5 h-5 text-gray-400" />
            <h3 className="font-bold">Environment Variables</h3>
          </div>
          <div className="space-y-3">
            {['API_KEY', 'DATABASE_URL', 'STRIPE_SECRET_KEY', 'AWS_ACCESS_ID'].map(env => (
              <div key={env} className="flex items-center justify-between p-2.5 rounded-lg border border-gray-50 bg-gray-50/50">
                <span className="text-xs font-mono font-semibold text-gray-600">{env}</span>
                <div className="flex gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span className="text-[10px] text-emerald-600 font-bold uppercase">Linked</span>
                </div>
              </div>
            ))}
            <button className="w-full text-xs font-bold text-gray-400 py-3 border-2 border-dashed border-gray-100 rounded-xl hover:border-gray-200 hover:text-gray-500 transition-all">
              Manage in Settings
            </button>
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <HelpCircle className="w-5 h-5 text-gray-400" />
            <h3 className="font-bold">Common Gotchas</h3>
          </div>
          <div className="space-y-4">
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-100">
              <p className="text-xs font-bold text-amber-800 mb-1">Port Conflicts</p>
              <p className="text-xs text-amber-700">If port 3000 is taken, use `KILL_PORT=3000 pnpm dev` to force start.</p>
            </div>
            <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
              <p className="text-xs font-bold text-gray-800 mb-1">First Time Setup</p>
              <p className="text-xs text-gray-600 italic">Ensure Docker is running before starting the DB container.</p>
            </div>
            <button className="w-full text-xs font-bold text-blue-600 py-2 hover:bg-blue-50 rounded-lg transition-colors">
              Add a Gotcha
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default RunbookTab;
