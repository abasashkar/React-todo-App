function TodoItem({ todo, toggleStatus, deleteTodo }) {
  return (
    <div className="todo">
      <div className="left">
        <input
          type="checkbox"
          checked={todo.status}
          onChange={(e) => toggleStatus(todo.id, e.target.checked)}
        />
        <p>{todo.text}</p>
      </div>

      <div className="right">
        <i className="fas fa-times" onClick={() => deleteTodo(todo.id)}></i>
      </div>
    </div>
  );
}

export default TodoItem;
