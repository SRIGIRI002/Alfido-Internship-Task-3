import { useState, useEffect, useContext } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import axios from 'axios'
import './App.css'

import { AuthProvider, AuthContext } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Register from './pages/Register'

const API_URL = 'http://localhost:5000/api/tasks'

// TaskDashboard (Previously our main App component, now protected)
function TaskDashboard() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')
  const [loading, setLoading] = useState(true)
  const { user } = useContext(AuthContext)

  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    try {
      const res = await axios.get(API_URL)
      setTasks(res.data)
      setLoading(false)
    } catch (err) {
      console.error('Error fetching tasks:', err)
      setLoading(false)
    }
  }

  const addTask = async (e) => {
    e.preventDefault()
    if (!newTask.trim()) return

    try {
      const res = await axios.post(API_URL, { title: newTask })
      setTasks([...tasks, res.data])
      setNewTask('')
    } catch (err) {
      console.error('Error adding task:', err)
    }
  }

  const toggleComplete = async (task) => {
    try {
      const res = await axios.patch(`${API_URL}/${task._id}`, {
        completed: !task.completed
      })
      setTasks(tasks.map(t => t._id === task._id ? res.data : t))
    } catch (err) {
      console.error('Error updating task:', err)
    }
  }

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`)
      setTasks(tasks.filter(t => t._id !== id))
    } catch (err) {
      console.error('Error deleting task:', err)
    }
  }

  return (
    <div className="container">
      <h1>Task Manager</h1>
      
      <form onSubmit={addTask} className="input-group">
        <input 
          type="text" 
          placeholder="What needs to be done?" 
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button type="submit" className="add-btn">Add Task</button>
      </form>

      {loading ? (
        <div className="loading">Loading your tasks...</div>
      ) : (
        <div className="task-list">
          {tasks.length === 0 ? (
            <div className="loading">No tasks yet. Add one above!</div>
          ) : (
            tasks.map(task => (
              <div key={task._id} className="task-item">
                <div className="task-content" onClick={() => toggleComplete(task)}>
                  <div className={`checkbox ${task.completed ? 'checked' : ''}`}></div>
                  <span className={`task-text ${task.completed ? 'completed' : ''}`}>
                    {task.title}
                  </span>
                </div>
                <button 
                  onClick={() => deleteTask(task._id)} 
                  className="delete-btn"
                  title="Delete Task"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}

function MainAppRoutes() {
  const { user } = useContext(AuthContext);
  
  return (
    <Routes>
      {/* Public auth pages, redirect to dashboard if logged in */}
      <Route 
        path="/login" 
        element={user ? <Navigate to="/" replace /> : <Login />} 
      />
      <Route 
        path="/register" 
        element={user ? <Navigate to="/" replace /> : <Register />} 
      />

      {/* Protected dashboard pages */}
      <Route 
        path="/" 
        element={
          <ProtectedRoute>
            <Navbar />
            <TaskDashboard />
          </ProtectedRoute>
        } 
      />

      {/* Fallback path redirects to home/dashboard */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <MainAppRoutes />
      </AuthProvider>
    </Router>
  )
}

export default App
