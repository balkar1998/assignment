import React, { useState } from 'react'
import type { Task, TaskStatus } from '../types'
import TaskItem from './TaskItem'

interface Props {
  tasks: Task[]
  onToggle: (id: string, status: TaskStatus) => void
  onDelete: (id: string) => void
  onEdit: (task: Task) => void
}

const TaskList: React.FC<Props> = ({ tasks, onToggle, onDelete, onEdit }) => {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})

  const groups = {
    'in-progress': tasks.filter((t) => t.status === 'in-progress'),
    pending: tasks.filter((t) => t.status === 'pending'),
    completed: tasks.filter((t) => t.status === 'completed'),
  }

  function toggle(key: string) {
    setCollapsed((s) => ({ ...s, [key]: !s[key] }))
  }

  return (
    <div className="task-list" role="list" aria-label="Task list">
      {tasks.length === 0 ? (
        <div className="empty">No tasks</div>
      ) : (
        <>
          <div className="task-section">
            <button className="section-header" onClick={() => toggle('in-progress')}>
              <span className="section-title">In Progress ({groups['in-progress'].length})</span>
              <span className={`chevron ${collapsed['in-progress'] ? '' : 'open'}`}>›</span>
            </button>
            {!collapsed['in-progress'] &&
              groups['in-progress'].map((t) => (
                <div key={t.id} className="task-row">
                  <TaskItem task={t} onToggle={onToggle} onDelete={onDelete} onEdit={() => onEdit(t)} />
                </div>
              ))}
          </div>

          <div className="task-section">
            <button className="section-header" onClick={() => toggle('pending')}>
              <span className="section-title">Pending ({groups.pending.length})</span>
              <span className={`chevron ${collapsed.pending ? '' : 'open'}`}>›</span>
            </button>
            {!collapsed.pending &&
              groups.pending.map((t) => (
                <div key={t.id} className="task-row">
                  <TaskItem task={t} onToggle={onToggle} onDelete={onDelete} onEdit={() => onEdit(t)} />
                </div>
              ))}
          </div>

          <div className="task-section">
            <button className="section-header" onClick={() => toggle('completed')}>
              <span className="section-title">Completed ({groups.completed.length})</span>
              <span className={`chevron ${collapsed.completed ? '' : 'open'}`}>›</span>
            </button>
            {!collapsed.completed &&
              groups.completed.map((t) => (
                <div key={t.id} className="task-row">
                  <TaskItem task={t} onToggle={onToggle} onDelete={onDelete} onEdit={() => onEdit(t)} />
                </div>
              ))}
          </div>
        </>
      )}
    </div>
  )
}

export default TaskList
