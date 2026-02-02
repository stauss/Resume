
import React, { useState } from 'react';
import { 
  X, Check, ChevronRight, ChevronLeft, 
  Folder, Laptop, Link2, Sparkles,
  Terminal, Globe, Zap
} from 'lucide-react';
import { Project, ProjectStatus, ProjectStage } from '../types';

interface WizardProps {
  onClose: () => void;
  onSave: (p: Project) => void;
}

const Wizard: React.FC<WizardProps> = ({ onClose, onSave }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    path: '~/Desktop/_Development/',
    ide: 'Cursor',
    runbook: '',
    figmaUrl: '',
    devCommand: 'pnpm dev'
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleFinish = () => {
    // Fix: Added missing properties 'history' and 'snapshots' to satisfy Project interface
    const newProject: Project = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name || 'Untitled Project',
      status: ProjectStatus.ACTIVE,
      stage: ProjectStage.IDEA,
      lastActivity: 'Just now',
      path: formData.path,
      ide: formData.ide as any,
      runbook: formData.runbook || 'Initial project setup.',
      nextSteps: ['Complete project initialization', 'Link first dev task'],
      attachments: formData.figmaUrl ? [{ id: 'f1', name: 'Design', type: 'url', path: formData.figmaUrl }] : [],
      commands: [{ id: 'c1', name: 'Dev', command: formData.devCommand }],
      notes: [],
      history: [],
      snapshots: [],
      errorCount: 0,
      hasFigmaChanges: false
    };
    onSave(newProject);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/40 mac-blur animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Add New Project</h2>
            <p className="text-sm text-gray-500">Let's get your workspace synchronized.</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-white rounded-xl transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="px-8 py-4 flex items-center gap-2">
          {[1, 2, 3].map(i => (
            <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-500 ${step >= i ? 'bg-blue-600' : 'bg-gray-100'}`} />
          ))}
        </div>

        {/* Content */}
        <div className="px-8 py-10 min-h-[400px]">
          {step === 1 && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div className="space-y-4">
                <label className="block">
                  <span className="text-sm font-bold text-gray-700">Project Name</span>
                  <input 
                    type="text" 
                    placeholder="e.g. Acme Dashboard"
                    className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-bold text-gray-700">Local Path</span>
                  <div className="mt-1 flex gap-2">
                    <div className="relative flex-1">
                      <Folder className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input 
                        type="text" 
                        className="block w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                        value={formData.path}
                        onChange={(e) => setFormData({...formData, path: e.target.value})}
                      />
                    </div>
                    <button className="px-4 py-2 text-sm font-bold bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                      Browse
                    </button>
                  </div>
                </label>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div className="space-y-4">
                <label className="block">
                  <span className="text-sm font-bold text-gray-700">Primary IDE</span>
                  <div className="grid grid-cols-3 gap-3 mt-2">
                    {['Cursor', 'VS Code', 'IntelliJ'].map(ide => (
                      <button 
                        key={ide}
                        onClick={() => setFormData({...formData, ide})}
                        className={`flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all ${
                          formData.ide === ide ? 'border-blue-600 bg-blue-50/50' : 'border-gray-100 hover:border-gray-200'
                        }`}
                      >
                        <Laptop className={`w-8 h-8 ${formData.ide === ide ? 'text-blue-600' : 'text-gray-300'}`} />
                        <span className={`text-xs font-bold ${formData.ide === ide ? 'text-blue-700' : 'text-gray-500'}`}>{ide}</span>
                      </button>
                    ))}
                  </div>
                </label>
                <label className="block mt-6">
                  <span className="text-sm font-bold text-gray-700">Startup Command</span>
                  <div className="relative mt-2">
                    <Terminal className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                      type="text" 
                      placeholder="e.g. pnpm dev"
                      className="block w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all font-mono text-sm"
                      value={formData.devCommand}
                      onChange={(e) => setFormData({...formData, devCommand: e.target.value})}
                    />
                  </div>
                </label>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div className="space-y-4">
                <label className="block">
                  <span className="text-sm font-bold text-gray-700">Project Context (Optional)</span>
                  <textarea 
                    rows={4}
                    placeholder="Briefly describe what this project does..."
                    className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all resize-none text-sm"
                    value={formData.runbook}
                    onChange={(e) => setFormData({...formData, runbook: e.target.value})}
                  />
                  <div className="mt-2 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                    <span className="text-[10px] text-gray-400 font-medium">Or paste your README and let Gemini extract the runbook</span>
                  </div>
                </label>
                <label className="block mt-6">
                  <span className="text-sm font-bold text-gray-700">Figma URL</span>
                  <div className="relative mt-2">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                      type="text" 
                      placeholder="https://figma.com/file/..."
                      className="block w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all text-sm"
                      value={formData.figmaUrl}
                      onChange={(e) => setFormData({...formData, figmaUrl: e.target.value})}
                    />
                  </div>
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-8 py-6 border-t border-gray-100 bg-gray-50/30 flex items-center justify-between">
          <button 
            onClick={step === 1 ? onClose : prevStep}
            className="flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-gray-500 hover:text-gray-700 transition-colors"
          >
            {step === 1 ? 'Cancel' : (
              <>
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </>
            )}
          </button>
          <button 
            onClick={step === 3 ? handleFinish : nextStep}
            className="flex items-center gap-2 px-8 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 transition-all active:scale-95"
          >
            <span>{step === 3 ? 'Finish Setup' : 'Continue'}</span>
            {step < 3 && <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Wizard;
