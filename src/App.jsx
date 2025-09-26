import { useState } from 'react'
import TodoList from './components/TodoList'
import './styles.css'

function App() {
  const [todos, setTodos] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [editId, setEditId] = useState(null)
  const [editValue, setEditValue] = useState('')
  const [error, setError] = useState('')




  // Check for duplicate todos
  const isDuplicate = (text) => {
    return todos.some(todo => 
      todo.text.toLowerCase() === text.toLowerCase() && todo.id !== editId
    )
  }
  // Add new todo
  const addTodo = () => {
    if (inputValue.trim() === '') {
      setError('Task cannot be empty!')
      return
    }
    if (isDuplicate(inputValue)) {
      setError('This task already exists!')
      return
    }
    
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    }
    
    setTodos([...todos, newTodo])
    setInputValue('')
    setError('')
  }

  // Delete todo
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  // Toggle todo completion
  const toggleComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  // Start editing todo
  const startEdit = (id, text) => {
    setEditId(id)
    setEditValue(text)
  }

  // Save edited todo
  const saveEdit = (id) => {
    if (editValue.trim() === '') {
      alert('Task cannot be empty!')
      return
    }
    if (isDuplicate(editValue)) {
      setError('This task already exists!')
      return
    }
    
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, text: editValue } : todo
    ))
    setEditId(null)
    setError('')
  }



  // Handle edit input change
  const handleEditChange = (e) => {
    setEditValue(e.target.value)
  }

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault()
    addTodo()
  }

  return (
    <div className="app">
      <h1>Todo List</h1>
      <form onSubmit={handleSubmit} className="todo-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value)
            setError('')
          }}
          placeholder="Add a new task"
          className={error ? 'error-input' : ''}
        />
        <button type="submit">Add</button>
      </form>
      {error && <div className="error-message">{error}</div>}
      <TodoList 
        todos={todos}
        deleteTodo={deleteTodo}
        toggleComplete={toggleComplete}
        editId={editId}
        startEdit={startEdit}
        saveEdit={saveEdit}
        editValue={editValue}
        handleEditChange={handleEditChange}
      />
    </div>
  )
}

export default App