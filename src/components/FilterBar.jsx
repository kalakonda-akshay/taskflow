import React from 'react';
import { STATUS_FILTERS, PRIORITY_FILTERS } from '../utils/helpers';

function FilterBar({ filters, onChange }) {
  const set = (key) => (val) => onChange({ ...filters, [key]: val });

  return (
    <div className="filter-bar">
      {/* Search */}
      <input
        className="filter-search"
        placeholder="🔍  Search tasks..."
        value={filters.search}
        onChange={(e) => set('search')(e.target.value)}
      />

      {/* Status chips */}
      <div className="filter-group">
        {STATUS_FILTERS.map((f) => (
          <button
            key={f.value}
            className={`filter-chip ${filters.status === f.value ? 'active' : ''}`}
            onClick={() => set('status')(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Priority chips */}
      <div className="filter-group">
        {PRIORITY_FILTERS.map((f) => (
          <button
            key={f.value}
            className={`filter-chip ${filters.priority === f.value ? 'active' : ''}`}
            onClick={() => set('priority')(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default FilterBar;
