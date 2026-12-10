import React from "react";

function AddTask({ task, setTask, addtask }) {
  return (
    <form onSubmit={addtask}>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a new task"
      />

      <button type="submit">Add</button>
    </form>
  );
}

export default AddTask;