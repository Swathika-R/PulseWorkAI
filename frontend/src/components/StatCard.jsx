
function StatCard({ stat }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${stat.color}`}>
        {stat.icon}
      </div>

      <div>
        <p>{stat.title}</p>
        <h2>{stat.value}</h2>
      </div>
    </div>
  );
}

export default StatCard;
