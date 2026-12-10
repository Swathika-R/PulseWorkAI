import React from "react";
import EditTask from "./EditTask";
import DeleteTask from "./DeleteTask";

function TaskList({ tasks, updatetask, deletetask }) {
  return (
    <ul>
      {tasks.map((item, index) => (
        <li key={index}>
          <span>{item}</span>

          <div className="task-buttons">
            <EditTask
              item={item}
              index={index}
              updatetask={updatetask}
            />

            <DeleteTask
              index={index}
              deletetask={deletetask}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;