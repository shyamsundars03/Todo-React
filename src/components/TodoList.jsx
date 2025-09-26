import TodoItem from './TodoItem'

const TodoList = ({ 
  todos, 
  deleteTodo, 
  toggleComplete, 
  editId, 
  startEdit, 
  saveEdit, 
  editValue, 
  handleEditChange 
}) => {
  return (
    <ul className="todo-list">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          toggleComplete={toggleComplete}
          editId={editId}
          startEdit={startEdit}
          saveEdit={saveEdit}
          editValue={editValue}
          handleEditChange={handleEditChange}
        />
      ))}
    </ul>
  )
}

export default TodoList