import React from 'react'
import type { Task, TaskStatus } from '../types'
import editIcon from '../assets/edit.png'
import deleteIcon from '../assets/delete.png'

interface Props {
  task: Task
  onToggle: (id: string, status: TaskStatus) => void
  onDelete: (id: string) => void
  onEdit: () => void
}

const TaskItem: React.FC<Props> = ({ task, onToggle, onDelete, onEdit }) => {
  const statusLabel = {
    'in-progress': 'In Progress',
    pending: 'Pending',
    completed: 'Completed',
  }

  const statusColor = {
    'in-progress': 'orange',
    pending: 'gray',
    completed: 'green',
  }

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'short', 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    }
    return date.toLocaleDateString('en-US', options)
  }

  return (
    <div className="task-item" role="listitem" aria-label={`Task ${task.title}`}>
      <div className="task-left">
        <button
          aria-label={task.status === 'completed' ? 'Mark as active' : 'Mark as completed'}
          className={`circle ${task.status === 'completed' ? 'checked' : ''}`}
          onClick={() => onToggle(task.id, task.status === 'completed' ? 'pending' : 'completed')}
        />
      </div>
      <div className="task-body">
        <div className="task-header">
          <div className={`task-title ${task.status === 'completed' ? 'done' : ''}`}>{task.title}</div>
          {task.status !== 'completed' && (
            <span className={`status-badge ${statusColor[task.status]}`}>
              <span className={`status-dot ${statusColor[task.status]}`}></span>
              {statusLabel[task.status]}
            </span>
          )}
        </div>
        {task.description && <div className="task-description">{task.description}</div>}
        <div className="task-footer">
          <div className="task-meta">{formatDate(task.createdAt)}</div>
          <div className="task-actions-bottom">
            <button className="icon-btn-text" aria-label="Edit task" onClick={onEdit}>
              <img src={editIcon} alt="Edit" className="icon-img" />
            </button>
            <button className="icon-btn-text delete" aria-label="Delete task" onClick={() => onDelete(task.id)}>
              <img src={deleteIcon} alt="Delete" className="icon-img" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TaskItem
