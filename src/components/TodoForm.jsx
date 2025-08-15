import React, { useState } from 'react'
import './TodoForm.css'

const TodoForm = ({ onAddTask }) => {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('medium-level')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim()) {
      onAddTask(title.trim(), priority)
      setTitle('')
      setPriority('medium-level')
    }
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What do you need to do?"
          className="todo-input"
          maxLength={100}
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="priority-select"
        >
          <option value="low-level">🟢 Low</option>
          <option value="medium-level">🟡 Medium</option>
          <option value="high-level">🔴 High</option>
        </select>
        <button type="submit" className="add-button">
        ╋ Add
        </button>
      </div>
    </form>
  )
}

export default TodoForm;
