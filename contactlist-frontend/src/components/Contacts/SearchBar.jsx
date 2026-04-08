import React, { useState } from 'react';

const SearchBar = ({ onSearch, onClear }) => {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    if (query.trim()) {
      onSearch(query);
    }
  };

  //user Enter press then automatic search
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="search-bar-container">
      <div className="search-input-group">
        <input
          type="text"
          placeholder="Search contacts..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          className="search-input"
        /> 
        <button onClick={handleSearch} className="search-btn">
          Search
        </button>
        {query && (
          <button onClick={onClear} className="clear-btn">
            Clear
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBar;