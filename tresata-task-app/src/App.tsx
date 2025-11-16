import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './styles.css'
import type { Task, TaskStatus } from './types'
import { generateId } from './utils/id'
import TaskListPage from './pages/TaskListPage'
import AddTaskPage from './pages/AddTaskPage'
import EditTaskPage from './pages/EditTaskPage'

const STORAGE_KEY = 'tresata.tasks.v1'

function App(): import('react').ReactElement {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as Task[]) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch {}
  }, [tasks])

  function addTask(title: string, description?: string) {
    const t: Task = {
      id: generateId(),
      title: title.trim(),
      description: description?.trim(),
      status: 'pending',
      createdAt: Date.now(),
    }
    setTasks((s) => [t, ...s])
  }

  function updateTask(updated: Task) {
    setTasks((s) => s.map((t) => (t.id === updated.id ? updated : t)))
  }

  function removeTask(id: string) {
    setTasks((s) => s.filter((t) => t.id !== id))
  }

  function toggleStatus(id: string, status: TaskStatus) {
    const task = tasks.find((t) => t.id === id)
    if (task) {
      updateTask({ ...task, status })
    }
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TaskListPage tasks={tasks} onToggle={toggleStatus} onDelete={removeTask} />} />
        <Route path="/add" element={<AddTaskPage onAdd={addTask} />} />
        <Route path="/edit/:id" element={<EditTaskPage tasks={tasks} onEdit={updateTask} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
