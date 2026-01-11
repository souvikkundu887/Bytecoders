import React from 'react';
import { FileText, Trash2, BookOpen } from 'lucide-react';
import { noteColors } from '../../data/constants';

const NotesList = ({ notes, onEdit, onDelete }) => {
  return (
    <div className="lg:col-span-1 space-y-4">
      <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <FileText size={20} />
        Your Notes ({notes.length})
      </h2>
      
      <div className="space-y-3 max-h-[calc(100vh-300px)] overflow-y-auto pr-2">
        {notes.map(note => {
          const color = noteColors.find(c => c.name === note.color) || noteColors[0];
          return (
            <div 
              key={note.id}
              onClick={() => onEdit(note)}
              className={`${color.bg} border ${color.border} rounded-xl p-4 cursor-pointer hover:scale-105 transition-all`}
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-white truncate flex-1">{note.title}</h3>
                <button 
                  onClick={(e) => { 
                    e.stopPropagation(); 
                    onDelete(note.id); 
                  }}
                  className="text-red-400 hover:text-red-300 ml-2"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <p className="text-gray-300 text-sm line-clamp-2 mb-2">{note.content}</p>
              <p className="text-xs text-gray-500">{note.timestamp}</p>
            </div>
          );
        })}
        
        {notes.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="mx-auto text-gray-600 mb-4" size={48} />
            <p className="text-gray-500">No notes yet. Start writing!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotesList;