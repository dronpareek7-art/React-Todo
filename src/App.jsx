import React, { useState } from "react";
import { MdOutlineModeEditOutline } from "react-icons/md";
import { AiFillDelete } from "react-icons/ai";
import "./App.css";


function App() {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editId, setEditId] = useState(null);

  function addtask(e) {
    e.preventDefault();
    if (editId) {
      setTasks(
        tasks.map((obj) => {
          return obj.id === editId ? { ...obj, task: input } : obj;
        }),
      );
    } else {
      const obj = { id: Date.now(), task: input };
      setTasks([...tasks, obj]);
      console.log(obj);
    }
    setInput("");
  }
  function deletetask(idtodelete) {
    setTasks(
      tasks.filter((obj) => {
        return obj.id !== idtodelete;
      }),
    );
  }

  function editTask(idtoedit) {
    const edit = tasks.find((obj) => {
      return obj.id == idtoedit;
    });
    setInput(edit.task);
    setEditId(idtoedit);
  }
  return (
    <form onSubmit={addtask}>
      <label htmlFor="">Task:</label>
      <input
        type="text"
        placeholder="Enter your text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit">Add task</button>

      <ul>
        {" "}
        {tasks.map((obj) => {
          return (
            <li key={obj.id}>
              {obj.task}
              <AiFillDelete onClick={() => deletetask(obj.id)} />{" "}
              <MdOutlineModeEditOutline onClick={() => editTask(obj.id)} />
            </li>
          );
        })}
      </ul>
    </form>
  );
}

export default App;
