
function RecentTasks({ tasks }) {
  return (
    <div className="panel tasks-panel">
      <div className="panel-header">
        <h3>Recent Tasks</h3>
        <a href="#tasks">View All →</a>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Task</th>
              <th>Project</th>
              <th>Assignee</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task, index) => (
              <tr key={index}>
                <td>
                  <input type="checkbox" />
                  {task.name}
                </td>

                <td>{task.project}</td>
                <td>{task.assignee}</td>

                <td>
                  <span
                    className={`status ${
                      task.status.toLowerCase().replace(" ", "-")
                    }`}
                  >
                    {task.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentTasks;

