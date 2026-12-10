import React from "react";

function DeleteTask({ index, deletetask }) {
  return (
    <button
      className="delete-btn"
      onClick={() => deletetask(index)}
    >
      Delete
    </button>
  );
}

export default DeleteTask;