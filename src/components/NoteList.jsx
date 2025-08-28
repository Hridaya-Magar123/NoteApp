// components/NoteList.jsx
import React from 'react';
import Note from './Note';

const NoteList = ({ notes, onEditNote, onDeleteNote, availableTags }) => {
  if (notes.length === 0) {
    return (
      <div className="empty-state">
        <i className="fas fa-search"></i>
        <h3>No notes found</h3>
        <p>Try adjusting your search or create a new note</p>
      </div>
    );
  }

  return (
    <div className="note-list">
      {notes.map(note => (
        <Note 
          key={note.id} 
          note={note} 
          onEdit={onEditNote} 
          onDelete={onDeleteNote}
          availableTags={availableTags}
        />
      ))}
    </div>
  );
};

export default NoteList;