import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

interface Props {
  onAdd: (title: string, description?: string) => void
}

const AddTaskPage: React.FC<Props> = ({ onAdd }) => {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const t = title.trim()
    if (!t) return
    onAdd(t, description.trim())
    navigate('/')
  }

  return (
    <div className="app-root">
      <header className="app-header">
        <button className="back-btn-header" onClick={() => navigate('/')} aria-label="Go back">
          ←
        </button>
        <h1 className="brand">Add Task</h1>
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

            <div className="form-actions">
              <button type="button" className="btn btn-muted" onClick={() => navigate('/')}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                ADD
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  )
}

export default AddTaskPage
