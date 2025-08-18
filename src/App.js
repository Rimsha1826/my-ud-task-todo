import { useState } from "react";
import Header from "./components/Header";
import TaskList from "./components/TaskList";
import AddTaskForm from "./components/AddTaskForm";

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Learn React basics" },
    { id: 2, text: "Build UDevs Task" }
  ]);

  //  CREATE
  const addTask = (text) => {
    setTasks([...tasks, { id: Date.now(), text }]);
  };

  //  DELETE
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  //  UPDATE
  const updateTask = (id, newText) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: newText } : task
      )
    );
  };

  return (
    <div>
      <Header title="UDevs - Todo App (CRUD)" />
      <AddTaskForm onAdd={addTask} />
      <TaskList tasks={tasks} onDelete={deleteTask} onUpdate={updateTask} />
    </div>
  );
}
