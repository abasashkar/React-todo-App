import "./App.css";
import { useState } from "react";
import InputBox from "./components/InputBox";
import TodoItem from "./components/TodoItems";

function App() {
  const [toDos, setTodos] = useState([]);
  const [toDo, setTodo] = useState("");

const addTodo = () => {
  if (toDo.trim() === "") return;
  setTodos([...toDos, { id: Date.now(), text: toDo, status: false }]);
  setTodo("");
};

  const deleteTodo = (id) => {
    setTodos(toDos.filter((todo) => todo.id !== id));
  };

  const toggleStatus = (id, checked) => {
    setTodos(
      toDos.map((t) => (t.id === id ? { ...t, status: checked } : t))
    );
  };

  return (
    <div className="app">
      <div className="mainHeading">
        <h1>ToDo List</h1>
      </div>

      <div className="subHeading">
        <br />
        <h2>Whoop, it's Wednesday 🌝 ☕</h2>
      </div>

      {/* Input box component */}
      <InputBox toDo={toDo} setTodo={setTodo} addTodo={addTodo} />

      {/* Todo list */}
      <div className="todos">
        {toDos.map((obj) => (
          <TodoItem
            key={obj.id}
            todo={obj}
            toggleStatus={toggleStatus}
            deleteTodo={deleteTodo}
          />
        ))}

        {/* Completed todos */}
        {toDos
          .filter((obj) => obj.status)
          .map((obj) => (
            <h1 key={obj.id}>{obj.text}</h1>
          ))}
      </div>
    </div>
  );
}

export default App;
