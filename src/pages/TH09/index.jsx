import { useState, useEffect } from "react";
import Dashboard from "./Dashboard";
import Board from "./Board";
import TaskList from "./TaskList";
import { saveData, loadData } from "./utils";

export default function TH09() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    setTasks(loadData());
  }, []);

  useEffect(() => {
    saveData(tasks);
  }, [tasks]);

  return (
    <div style={{ padding: 20 }}>
      <h1>Task Manager</h1>

      <Dashboard tasks={tasks} />
      <Board tasks={tasks} setTasks={setTasks} />
      <TaskList tasks={tasks} setTasks={setTasks} />
    </div>
  );
}