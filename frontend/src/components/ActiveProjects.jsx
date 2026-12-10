
function ActiveProjects({ projects }) {
  return (
    <div className="panel projects-panel">
      <div className="panel-header">
        <h3>Active Projects</h3>
        <a href="#projects">View All →</a>
      </div>

      <div className="project-list">
        {projects.map((project) => (
          <div className="project-item" key={project.name}>
            <div className={`project-icon ${project.color}`}>
              {project.icon}
            </div>

            <div className="project-info">
              <h4>{project.name}</h4>
              <p>{project.members} members</p>
            </div>

            <span
              className={`project-status ${
                project.status === "Active" ? "active" : "hold"
              }`}
            >
              {project.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ActiveProjects;
