import React from 'react'
import './TodoFilter.css'

const TodoFilter = ({ currentFilter, onFilterChange }) => {
  const filters = [
    { value: 'all-tasks', label: '📋 All tasks', icon: '📋' },
    { value: 'high-level', label: '🔴 High', icon: '🔴' },
    { value: 'medium-level', label: '🟡 Medium', icon: '🟡' },
    { value: 'low-level', label: '🟢 Low', icon: '🟢' }
  ]

  return (
    <div className="todo-filter">
      <h3>Filter by priority:</h3>
      <div className="filter-buttons">
        {filters.map(filter => (
          <button
            key={filter.value}
            onClick={() => onFilterChange(filter.value)}
            className={`filter-button ${currentFilter === filter.value ? 'active' : ''}`}
          >
            {filter.icon} {filter.label.replace(filter.icon, '').trim()}
          </button>
        ))}
      </div>
    </div>
  )
}

export default TodoFilter;
