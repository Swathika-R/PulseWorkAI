import React from "react";

function EditTask({ item, index, updatetask }) {
  return (
    <button
      className="update-btn"
      onClick={() => updatetask(index)}
    >
      Edit
    </button>
  );
}

export default EditTask;