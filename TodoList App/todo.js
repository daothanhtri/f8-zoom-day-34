const { useState } = React;

let uniqId = 0;

function TodoApp() {
  const [inputValue, setInputValue] = useState("");
  const [todos, setTodos] = useState([]);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setTodos([
        ...todos,
        { id: ++uniqId, text: inputValue, completed: false },
      ]);
      setInputValue("");
    }
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleToggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const totalTasks = todos.length;
  const completedTasks = todos.filter((todo) => todo.completed).length;
  const remainingTasks = totalTasks - completedTasks;

  return (
    <div className="container todo-container">
      <h2 className="todo-app-title">Danh sách công việc</h2>
      <form onSubmit={handleSubmit} className="todo-input-group">
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Thêm công việc mới..."
          className="todo-input"
        />
        <button type="submit" className="add-button">
          Thêm
        </button>
      </form>
      <div className="todo-list-section">
        {todos.length === 0 ? (
          <p className="empty-message">
            🎉 Chưa có công việc nào. Hãy thêm công việc đầu tiên!
          </p>
        ) : (
          <ul className="todo-items-list">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className={`todo-item ${todo.completed ? "completed" : ""}`}
              >
                <div className="todo-item-left">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => handleToggleComplete(todo.id)}
                    className="todo-checkbox"
                  />
                  <span className="todo-text">{todo.text}</span>
                </div>
                <button
                  onClick={() => handleDelete(todo.id)}
                  className="delete-button"
                >
                  Xóa
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="todo-stats">
        <p>
          Tổng: <strong>{totalTasks}</strong> task.
        </p>
        <p>
          Hoàn thành: <strong>{completedTasks}</strong> task.
        </p>
        <p>
          Còn lại: <strong>{remainingTasks}</strong> task.
        </p>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<TodoApp />);
