import React, { useState } from 'react'

interface Props {
  onAdd: (title: string, description?: string) => void
  open: boolean
  onClose: () => void
}

const AddTaskForm: React.FC<Props> = ({ onAdd, open, onClose }) => {
  const [value, setValue] = useState('')
  const [description, setDescription] = useState('')

  function submit(e?: React.FormEvent) {
    e?.preventDefault()
    const v = value.trim()
    if (!v) return
    onAdd(v, description)
    setValue('')
    setDescription('')
    onClose()
  }

  return (
    <div className={`add-panel ${open ? 'open' : ''}`} role="dialog" aria-modal={open} aria-label="Add task panel">
      <div className="add-panel-inner">
        <header className="panel-top">
          <button className="back-btn" onClick={onClose} aria-label="Close add task">
            ←
          </button>
          <h2 className="panel-title">Add Task</h2>
        </header>
        <form className="add-form-full" onSubmit={submit}>
          <label className="field">
            <input
              className="add-input-full"
              aria-label="Task title"
              placeholder="Enter the title"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
          </label>
          <label className="field">
            <textarea
              className="add-textarea-full"
              placeholder="Enter the description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </label>

          <div className="add-actions-full">
            <button type="button" className="btn btn-muted" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              ADD
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddTaskForm
