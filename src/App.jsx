// App.jsx
import React, { useState, useEffect } from 'react';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import SearchBar from './components/SearchBar';
import TagFilter from './components/TagFilter';
import Auth from './components/Auth';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [notes, setNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('all');
  const [availableTags, setAvailableTags] = useState([]);

  // Load notes for logged-in user
  useEffect(() => {
    if (user) {
      const savedNotes = JSON.parse(localStorage.getItem(`notes_${user}`)) || [];
      setNotes(savedNotes);
      const tags = [...new Set(savedNotes.flatMap(note => note.tags || []))];
      setAvailableTags(tags);
    } else {
      setNotes([]);
      setAvailableTags([]);
    }
  }, [user]);

  // Save notes to localStorage for current user
  useEffect(() => {
    if (user) {
      localStorage.setItem(`notes_${user}` , JSON.stringify(notes));
      const tags = [...new Set(notes.flatMap(note => note.tags || []))];
      setAvailableTags(tags);
    }
  }, [notes, user]);

  // Add a new note
  const addNote = (note) => {
    const newNote = {
      id: Date.now(),
      title: note.title,
      content: note.content,
      tags: note.tags || [],
      date: new Date().toISOString()
    };
    setNotes([...notes, newNote]);
  };

  // Edit an existing note
  const editNote = (id, updatedNote) => {
    setNotes(notes.map(note => 
      note.id === id ? {...updatedNote, id, date: new Date().toISOString()} : note
    ));
  };

  // Delete a note
  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  // Logout
  const handleLogout = () => {
    setUser(null);
  };

  // Filter notes based on search term and selected tag
  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          note.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = selectedTag === 'all' || (note.tags && note.tags.includes(selectedTag));
    return matchesSearch && matchesTag;
  });

  if (!user) {
    return <Auth onLogin={setUser} />;
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1><i className="fas fa-sticky-note"></i> Notes App</h1>
        <p>Keep your thoughts organized</p>
        <div style={{ position: 'absolute', top: 20, right: 30 }}>
          <span style={{ marginRight: '1rem', fontWeight: 'bold' }}>Hi, {user}</span>
          <button onClick={handleLogout} style={{ background: '#ef4444', color: 'white', border: 'none', borderRadius: 4, padding: '0.5rem 1rem', cursor: 'pointer' }}>Logout</button>
        </div>
      </header>

      <div className="app-container">
        <div className="sidebar">
          <NoteForm onSubmit={addNote} availableTags={availableTags} />
          <TagFilter 
            tags={availableTags} 
            selectedTag={selectedTag} 
            onSelectTag={setSelectedTag} 
          />
        </div>

        <div className="main-content">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          <NoteList 
            notes={filteredNotes} 
            onEditNote={editNote} 
            onDeleteNote={deleteNote} 
            availableTags={availableTags}
          />
        </div>
      </div>
    </div>
  );
}

export default App;