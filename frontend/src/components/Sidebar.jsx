
function Sidebar({ menuItems }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-icon">🐇</span>
        <span>PulseWorks AI</span>
      </div>

      <nav>
        {menuItems.map((item) => (
          <a
            href="#"
            key={item.name}
            className={`nav-item ${
              item.name === "Dashboard" ? "selected" : ""
            }`}
            onClick={(e) => e.preventDefault()}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.name}
          </a>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
