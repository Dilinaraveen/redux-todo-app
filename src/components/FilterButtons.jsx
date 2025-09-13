import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectFilter, setFilter } from '../store/slices/todosSlice';

function FilterButtons() {
  const dispatch = useDispatch();
  const currentFilter = useSelector(selectFilter);
  
  const filters = [
    { key: 'all', label: 'All' },
    { key: 'active', label: 'Active' },
    { key: 'completed', label: 'Completed' },
  ];
  
  return (
    <div className="filter-buttons">
      {filters.map(filter => (
        <button
          key={filter.key}
          onClick={() => dispatch(setFilter(filter.key))}
          className={`filter-btn ${currentFilter === filter.key ? 'active' : ''}`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}

export default FilterButtons;