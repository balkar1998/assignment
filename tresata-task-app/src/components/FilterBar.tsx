import React from 'react'

export type Filter = 'all' | 'active' | 'completed'

interface Props {
  filter: Filter
  onChange: (f: Filter) => void
}

const FilterBar: React.FC<Props> = ({ filter, onChange }) => {
  return (
    <div className="filter-bar" role="tablist" aria-label="Filter tasks">
      <button
        aria-pressed={filter === 'all'}
        className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
        onClick={() => onChange('all')}
      >
        All
      </button>
      <button
        aria-pressed={filter === 'active'}
        className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
        onClick={() => onChange('active')}
      >
        Active
      </button>
      <button
        aria-pressed={filter === 'completed'}
        className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
        onClick={() => onChange('completed')}
      >
        Completed
      </button>
    </div>
  )
}

export default FilterBar
