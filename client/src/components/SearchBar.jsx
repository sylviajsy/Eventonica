import React, { useState } from 'react'
import "../scss/SearchBar.scss"

const SearchBar = ({ onSearch }) => {
    const [filters, setFilters] = useState({ name: '', category: '', date: '' });

    const handleSearch = () => {

        const params = new URLSearchParams();
        if (filters.name) params.append('name', filters.name);
        if (filters.category) params.append('category', filters.category);
        if (filters.date) params.append('date', filters.date);

        onSearch(params.toString()); // send back name=xx&category=yy
    };

  return (
    <div className="search-section">
            <input placeholder="Name" 
                  onChange={e => setFilters({...filters, name: e.target.value})} />
            <input placeholder="Category" 
                  onChange={e => setFilters({...filters, category: e.target.value})} />
            <input type="date" 
                  onChange={e => setFilters({...filters, date: e.target.value})} />
            <button onClick={handleSearch}>Search</button>
        </div>
  )
}

export default SearchBar
