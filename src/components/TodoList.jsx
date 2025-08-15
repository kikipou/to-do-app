import React from 'react'
import './TodoList.css'
import TodoItem from './TodoItem'

const TodoList = ({ tasks, onDeleteTask, onToggleTask }) => {
  if (tasks.length === 0) {
    return (
      <div className="todo-list empty">
        <p>No tasks to show with the current filter</p>
      </div>
    )
  }

  return (
    <div className="todo-list">
      {tasks.map(task => (
        <TodoItem
          key={task.id}
          task={task}
          onDelete={onDeleteTask}
          onToggle={onToggleTask}
        />
      ))}
    </div>
  )
}

export default TodoList;
