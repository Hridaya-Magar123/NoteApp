// components/TagFilter.jsx
import React from 'react';

const TagFilter = ({ tags, selectedTag, onSelectTag }) => {
  return (
    <div className="tag-filter">
      <h3>Filter by Tags</h3>
      <div className="tag-filter-options">
        <button
          className={selectedTag === 'all' ? 'active' : ''}
          onClick={() => onSelectTag('all')}
        >
          All Notes
        </button>
        {tags.map(tag => (
          <button
            key={tag}
            className={selectedTag === tag ? 'active' : ''}
            onClick={() => onSelectTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TagFilter;