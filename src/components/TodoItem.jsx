const TodoItem = ({ 
  todo, 
  deleteTodo, 
  toggleComplete, 
  editId, 
  startEdit, 
  saveEdit, 
  editValue, 
  handleEditChange 
}) => {
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      {editId === todo.id ? (
        <>
          <input type="text"value={editValue}onChange={handleEditChange}/>
          <button className="save-btn" onClick={() => saveEdit(todo.id)}>Save </button>
        </>
      ) : (
        <>
          <input type="checkbox" checked={todo.completed}onChange={() => toggleComplete(todo.id)} />
          <span>{todo.text}</span>
          <div className="todo-actions">
            <button 
              onClick={() => startEdit(todo.id, todo.text)}
              disabled={todo.completed}
              className={todo.completed ? 'disabled-btn' : ''}
            >
              Edit
            </button>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </div>
        </>
      )}
    </li>
  )
}

export default TodoItem