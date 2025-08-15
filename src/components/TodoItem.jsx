import React from 'react'
import './TodoItem.css'

const TodoItem = ({ task, onDelete, onToggle }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high-level': return '#ff4757'
      case 'medium-level': return '#ffa502'
      case 'low-level': return '#2ed573'
      default: return '#747d8c'
    }
  }

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high-level': return '🔴'
      case 'medium-level': return '🟡'
      case 'low-level': return '🟢'
      default: return '⚪'
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className={`todo-item ${task.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <div className="todo-header">
          <div className="priority-badge" style={{ backgroundColor: getPriorityColor(task.priority) }}>
            {getPriorityIcon(task.priority)} {task.priority}
          </div>
          <span className="todo-date">{formatDate(task.createdAt)}</span>
        </div>
        
        <div className="todo-main">
          <label className="todo-checkbox">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggle(task.id)}
            />
            <span className="checkmark"></span>
          </label>
          
          <h3 className={`todo-title ${task.completed ? 'completed' : ''}`}>
            {task.title}
          </h3>
        </div>
      </div>
      
      <button
        onClick={() => onDelete(task.id)}
        className="delete-button"
        title="Delete task"
      >
        🗑️
      </button>
    </div>
  )
}

export default TodoItem;
