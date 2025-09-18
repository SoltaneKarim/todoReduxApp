import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/Actions";

function AddTask() {
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!description) return;
    const newTask = {
      id: Date.now(),
      description,
      isDone: false,
    };
    dispatch(addTask(newTask));
    setDescription("");
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter task..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button onClick={handleAdd}>Add Task</button>
    </div>
  );
}

export default AddTask;
