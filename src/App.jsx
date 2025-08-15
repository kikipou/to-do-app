import React, { useState, useEffect } from 'react'
import './App.css'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import TodoFilter from './components/TodoFilter'

function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all-tasks')

  // Cargar tareas desde localStorage al iniciar
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks')
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks))
    }
  }, [])

  // Guardar tareas en localStorage cuando cambien
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  // Agregar nueva tarea
  const addTask = (title, priority) => {
    const newTask = {
      id: Date.now(),
      title,
      priority,
      completed: false,
      createdAt: new Date().toISOString()
    }
    setTasks([...tasks, newTask])
  }

  // Eliminar tarea
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  // Cambiar estado de completado
  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  // Filtrar tareas según prioridad
  const filteredTasks = tasks.filter(task => {
    if (filter === 'all-tasks') return true
    return task.priority === filter
  })

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1>To Do App📝</h1>
          <p>Organize your day!</p>
        </header>
        
        <TodoForm onAddTask={addTask} />
        
        <TodoFilter 
          currentFilter={filter} 
          onFilterChange={setFilter} 
        />
        
        <TodoList 
          tasks={filteredTasks}
          onDeleteTask={deleteTask}
          onToggleTask={toggleTask}
        />
        
        {tasks.length === 0 && (
          <div className="empty-state">
            <p>No pending tasks 🎯</p>
            <p>¡Add your first task!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App;
