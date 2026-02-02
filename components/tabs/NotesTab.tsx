
import React, { useState } from 'react';
import { MessageSquare, Plus, FileText, Anchor, Clock, Trash2 } from 'lucide-react';
import { Project, ProjectNote } from '../../types';

interface NotesTabProps {
  project: Project;
}

const NotesTab: React.FC<NotesTabProps> = ({ project }) => {
  const [notes, setNotes] = useState<ProjectNote[]>(project.notes);
  const [newNote, setNewNote] = useState('');

  const handleAddNote = () => {
    if (!newNote.trim()) return;
    const note: ProjectNote = {
      id: Math.random().toString(36).substr(2, 9),
      content: newNote,
      timestamp: new Date().toISOString().split('T')[0]
    };
    setNotes([note, ...notes]);
    setNewNote('');
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  return (
    <div className="max-w-4xl space-y-8 animate-in fade-in duration-300">
      <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <Plus className="w-5 h-5 text-blue-500" />
          Quick Note
        </h3>
        <div className="relative">
          <textarea 
            className="w-full bg-gray-50 border border-gray-100 rounded-xl p-4 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all resize-none"
            placeholder="Type a project note or context snippet..."
            rows={3}
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
          />
          <button 
            onClick={handleAddNote}
            disabled={!newNote.trim()}
            className="absolute bottom-3 right-3 px-4 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Save Note
          </button>
        </div>
      </section>

      <div className="space-y-4">
        {notes.length === 0 && (
          <div className="py-12 text-center text-gray-400">
            <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-10" />
            <p className="text-sm font-medium">No notes yet</p>
            <p className="text-xs mt-1">Keep track of important context here</p>
          </div>
        )}
        
        {notes.map(note => (
          <div key={note.id} className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:border-gray-200 transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                {note.filePath ? (
                  <div className="flex items-center gap-1.5 px-2 py-0.5 bg-purple-50 text-purple-600 rounded-md text-[10px] font-bold">
                    <Anchor className="w-3 h-3" />
                    <span>{note.filePath}</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 px-2 py-0.5 bg-gray-100 text-gray-500 rounded-md text-[10px] font-bold">
                    <FileText className="w-3 h-3" />
                    <span>Project Note</span>
                  </div>
                )}
                <div className="flex items-center gap-1 text-[10px] text-gray-400">
                  <Clock className="w-3 h-3" />
                  <span>{note.timestamp}</span>
                </div>
              </div>
              <button 
                onClick={() => deleteNote(note.id)}
                className="p-1.5 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
              {note.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotesTab;
