import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import type { Task, TaskStatus } from '../types'

interface Props {
  tasks: Task[]
  onEdit: (task: Task) => void
}

const EditTaskPage: React.FC<Props> = ({ tasks, onEdit }) => {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const task = tasks.find((t) => t.id === id)

  const [title, setTitle] = useState(task?.title || '')
  const [description, setDescription] = useState(task?.description || '')
  const [status, setStatus] = useState<TaskStatus>(task?.status || 'pending')
  const [dropdownOpen, setDropdownOpen] = useState(false)

  useEffect(() => {
    if (!task) {
      navigate('/')
    }
  }, [task, navigate])

  if (!task) return null

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const t = title.trim()
    if (!t || !task) return
    onEdit({ 
      id: task.id,
      title: t, 
      description: description.trim(), 
      status,
      createdAt: task.createdAt
    })
    navigate('/')
  }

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

  return (
    <div className="app-root">
      <header className="app-header">
        <button className="back-btn-header" onClick={() => navigate('/')} aria-label="Go back">
          ←
        </button>
        <h1 className="brand">Edit Task</h1>
      </header>

      <main className="container">
        <section className="panel">
          <form className="form-page" onSubmit={handleSubmit}>
            <div className="form-field">
              <input
                className="form-input"
                placeholder="Enter the title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                autoFocus
              />
            </div>

            <div className="form-field">
              <textarea
                className="form-textarea"
                placeholder="Enter the description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label className="field-label">Status</label>
              <div className="status-dropdown">
                <button
                  type="button"
                  className="status-current"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  <span className={`status-dot ${statusColor[status]}`}></span>
                  {statusLabel[status]}
                  <span className="dropdown-arrow">{dropdownOpen ? '▲' : '▼'}</span>
                </button>
                {dropdownOpen && (
                  <div className="status-options show">
                    <button
                      type="button"
                      className="status-option"
                      onClick={() => {
                        setStatus('pending')
                        setDropdownOpen(false)
                      }}
                    >
                      <span className="status-dot gray"></span>
                      Pending
                    </button>
                    <button
                      type="button"
                      className="status-option"
                      onClick={() => {
                        setStatus('in-progress')
                        setDropdownOpen(false)
                      }}
                    >
                      <span className="status-dot orange"></span>
                      In Progress
                    </button>
                    <button
                      type="button"
                      className="status-option"
                      onClick={() => {
                        setStatus('completed')
                        setDropdownOpen(false)
                      }}
                    >
                      <span className="status-dot green"></span>
                      Completed
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="form-actions">
              <button type="button" className="btn btn-muted" onClick={() => navigate('/')}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Update
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  )
}

export default EditTaskPage
