import React, { useState } from 'react';
import Navigation from '../common/Navigation';
import NotesList from './NotesList';
import NoteEditor from './NoteEditor';
import { Plus } from 'lucide-react';

const Notes = ({ currentUser, userStats, onLogout, onNavigate, currentView, showNotification }) => {
  const [notes, setNotes] = useState([
    { 
      id: 1, 
      title: 'React Hooks', 
      content: 'useState and useEffect are essential...', 
      timestamp: '2025-01-11 10:30', 
      color: 'purple' 
    },
    { 
      id: 2, 
      title: 'Node.js Basics', 
      content: 'Event-driven architecture is key...', 
      timestamp: '2025-01-10 15:45', 
      color: 'blue' 
    }
  ]);
  
  const [currentNote, setCurrentNote] = useState(null);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [noteColor, setNoteColor] = useState('purple');

  const createNewNote = () => {
    setCurrentNote(null);
    setNoteTitle('');
    setNoteContent('');
    setNoteColor('purple');
  };

  const saveNote = () => {
    if (!noteTitle.trim() && !noteContent.trim()) {
      showNotification('Note is empty', 'error');
      return;
    }

    const now = new Date();
    const timestamp = now.toLocaleString('en-US', { 
      year: 'numeric', 
      month: '2-digit', 
      day: '2-digit', 
      hour: '2-digit', 
      minute: '2-digit' 
    });

    if (currentNote) {
      setNotes(notes.map(note => 
        note.id === currentNote.id 
          ? { ...note, title: noteTitle || 'Untitled', content: noteContent, timestamp, color: noteColor }
          : note
      ));
      showNotification('Note updated', 'success');
    } else {
      const newNote = {
        id: Date.now(),
        title: noteTitle || 'Untitled',
        content: noteContent,
        timestamp,
        color: noteColor
      };
      setNotes([newNote, ...notes]);
      showNotification('Note saved', 'success');
    }
    createNewNote();
  };

  const editNote = (note) => {
    setCurrentNote(note);
    setNoteTitle(note.title);
    setNoteContent(note.content);
    setNoteColor(note.color);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
    if (currentNote && currentNote.id === id) {
      createNewNote();
    }
    showNotification('Note deleted', 'info');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navigation 
        currentUser={currentUser}
        userStats={userStats}
        currentView={currentView}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Study Notes</h1>
            <p className="text-gray-400">A distraction-free space for your thoughts</p>
          </div>
          <button 
            onClick={createNewNote}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-bold hover:from-purple-700 hover:to-blue-700"
          >
            <Plus size={20} />
            New Note
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <NotesList 
            notes={notes}
            onEdit={editNote}
            onDelete={deleteNote}
          />
          
          <NoteEditor 
            currentNote={currentNote}
            noteTitle={noteTitle}
            noteContent={noteContent}
            noteColor={noteColor}
            onTitleChange={setNoteTitle}
            onContentChange={setNoteContent}
            onColorChange={setNoteColor}
            onSave={saveNote}
          />
        </div>
      </div>
    </div>
  );
};

export default Notes;