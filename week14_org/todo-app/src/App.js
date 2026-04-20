import React, { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [list, setList] = useState([]);

  const addTask = () => {
    if (task !== "") {
      setList([...list, { text: task, done: false, date }]);
      setTask("");
      setDate("");
    }
  };

  const toggleDone = (index) => {
    const newList = [...list];
    newList[index].done = !newList[index].done;
    setList(newList);
  };

  const deleteTask = (index) => {
    setList(list.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <h2>✨ TODO App</h2>

      <div className="input-box">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task..."
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button onClick={addTask}>➕ Add</button>
      </div>

      <ul>
        {list.map((item, index) => (
          <li key={index} className={item.done ? "done" : ""}>
            <input
              type="checkbox"
              checked={item.done}
              onChange={() => toggleDone(index)}
            />

            <span>{item.text}</span>

            <small>📅 {item.date}</small>

            <button onClick={() => deleteTask(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

// cd week14
// npx create-react-app todo-app
// cd todo-app
// npm start