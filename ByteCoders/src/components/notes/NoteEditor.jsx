import React from 'react';
import { Save } from 'lucide-react';
import { noteColors } from '../../data/constants';

const NoteEditor = ({ 
  currentNote, 
  noteTitle, 
  noteContent, 
  noteColor, 
  onTitleChange, 
  onContentChange, 
  onColorChange, 
  onSave 
}) => {
  const selectedColor = noteColors.find(c => c.name === noteColor) || noteColors[0];

  return (
    <div className="lg:col-span-2 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-8 shadow-2xl">
      <div className="mb-6">
        <input 
          type="text"
          value={noteTitle}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="Note Title..."
          className="w-full bg-transparent border-none text-3xl font-bold text-white placeholder-gray-600 focus:outline-none mb-4"
        />
        
        <div className="flex items-center gap-3 mb-4">
          <span className="text-sm text-gray-400">Color:</span>
          {noteColors.map(color => (
            <button
              key={color.name}
              onClick={() => onColorChange(color.name)}
              className={`w-8 h-8 rounded-full bg-gradient-to-br ${color.from} ${color.to} ${
                noteColor === color.name ? 'ring-4 ring-white/50' : ''
              } hover:scale-110 transition-all`}
            />
          ))}
        </div>
      </div>

      <textarea
        value={noteContent}
        onChange={(e) => onContentChange(e.target.value)}
        placeholder="Start writing your notes here...

Take your time. This is a distraction-free zone.
No notifications. No interruptions. Just you and your thoughts."
        className="w-full h-[calc(100vh-450px)] bg-transparent border-none text-lg text-gray-200 placeholder-gray-600 focus:outline-none resize-none leading-relaxed"
      />

      <div className="flex items-center justify-between mt-6 pt-6 border-t border-white/10">
        <div className="text-sm text-gray-500">
          {noteContent.length} characters • {noteContent.split(' ').filter(w => w.length > 0).length} words
        </div>
        <button 
          onClick={onSave}
          className={`flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${selectedColor.from} ${selectedColor.to} text-white rounded-lg font-bold hover:scale-105 transition-all`}
        >
          <Save size={20} />
          {currentNote ? 'Update Note' : 'Save Note'}
        </button>
      </div>
    </div>
  );
};

export default NoteEditor;