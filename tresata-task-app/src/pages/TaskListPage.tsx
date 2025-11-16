import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Task, TaskStatus } from '../types'
import TaskList from '../components/TaskList'

interface Props {
  tasks: Task[]
  onToggle: (id: string, status: TaskStatus) => void
  onDelete: (id: string) => void
}

const TaskListPage: React.FC<Props> = ({ tasks, onToggle, onDelete }) => {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  const filtered = tasks.filter((t) => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return t.title.toLowerCase().includes(q)
  })

  return (
    <div className="app-root" role="application" aria-label="To-do application">
      <header className="app-header">
        <h1 className="brand">TO-DO APP</h1>
      </header>

      <main className="container">
        <section className="panel">
          <div className="panel-inner">
            <div className="search-wrap">
              <input
                aria-label="Search tasks"
                className="search"
                placeholder="Search To-Do"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <TaskList
              tasks={filtered}
              onToggle={onToggle}
              onDelete={onDelete}
              onEdit={(task) => navigate(`/edit/${task.id}`)}
            />
          </div>

          <button className="fab" aria-label="Add task" onClick={() => navigate('/add')}>
            +
          </button>
        </section>
      </main>
    </div>
  )
}

export default TaskListPage
