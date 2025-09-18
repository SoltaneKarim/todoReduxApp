import React, { useState } from "react";
import { useSelector } from "react-redux";
import Task from "./Task";

function ListTask() {
  const tasks = useSelector((state) => state.tasks);
  const [filter, setFilter] = useState("all");

  const filteredTasks =
    filter === "done" ? tasks.filter((t) => t.isDone) :
    filter === "not" ? tasks.filter((t) => !t.isDone) :
    tasks;

  return (
    <div>
      <div style={{ marginBottom: "10px" }}>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("done")}>Done</button>
        <button onClick={() => setFilter("not")}>Not Done</button>
      </div>
      {filteredTasks.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
}

export default ListTask;
