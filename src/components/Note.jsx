// components/Note.jsx
import React, { useState } from 'react';

const Note = ({ note, onEdit, onDelete, availableTags }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(note.title);
  const [editContent, setEditContent] = useState(note.content);
  const [editTags, setEditTags] = useState(note.tags || []);
  const [newTag, setNewTag] = useState('');

  const handleSave = () => {
    onEdit(note.id, {
      title: editTitle.trim(),
      content: editContent.trim(),
      tags: editTags
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(note.title);
    setEditContent(note.content);
    setEditTags(note.tags || []);
    setIsEditing(false);
  };

  const addTag = () => {
    if (newTag.trim() && !editTags.includes(newTag.trim())) {
      setEditTags([...editTags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove) => {
    setEditTags(editTags.filter(tag => tag !== tagToRemove));
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isEditing) {
    return (
      <div className="note editing">
        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          className="edit-title"
        />
        <textarea
          value={editContent}
          onChange={(e) => setEditContent(e.target.value)}
          className="edit-content"
        />
        
        <div className="tags-section">
          <div className="tags-container">
            {editTags.map(tag => (
              <span key={tag} className="tag">
                {tag}
                <button 
                  type="button" 
                  onClick={() => removeTag(tag)}
                  className="tag-remove"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
          <div className="tag-input-row">
            <input
              type="text"
              placeholder="Add a tag"
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              className="tag-input"
            />
            <button type="button" onClick={addTag} className="add-tag-btn">
              Add
            </button>
          </div>
        </div>
        
        <div className="note-actions">
          <button onClick={handleSave} className="save-btn">Save</button>
          <button onClick={handleCancel} className="cancel-btn">Cancel</button>
        </div>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      onDelete(note.id);
    }
  };

  return (
    <div className="note">
      <h3 className="note-title">{note.title}</h3>
      <p className="note-content">{note.content}</p>
      
      {note.tags && note.tags.length > 0 && (
        <div className="tags-container">
          {note.tags.map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      )}
      
      <div className="note-footer">
        <span className="note-date">{formatDate(note.date)}</span>
        <div className="note-actions">
          <button onClick={() => setIsEditing(true)} className="edit-btn">
            <i className="fas fa-edit"></i> Edit
          </button>
          <button onClick={handleDelete} className="delete-btn">
            <i className="fas fa-trash"></i> Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default Note;