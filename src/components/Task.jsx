import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../redux/Actions";

function Task({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editDesc, setEditDesc] = useState(task.description);

  const handleToggle = () => dispatch(toggleTask(task.id));
  const handleEdit = () => {
    dispatch(editTask({ id: task.id, description: editDesc }));
    setIsEditing(false);
  };

  return (
    <div style={{ marginBottom: "10px" }}>
      {isEditing ? (
        <>
          <input value={editDesc} onChange={(e) => setEditDesc(e.target.value)} />
          <button onClick={handleEdit}>Save</button>
        </>
      ) : (
        <>
          <span
            onClick={handleToggle}
            style={{ textDecoration: task.isDone ? "line-through" : "none", cursor: "pointer" }}
          >
            {task.description}
          </span>
          <button onClick={() => setIsEditing(true)}>Edit</button>
        </>
      )}
    </div>
  );
}

export default Task;
