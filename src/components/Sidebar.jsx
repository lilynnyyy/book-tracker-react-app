import React from "react";
import {
  FaBook,
  FaHeart,
  FaReadme,
  FaCheckCircle,
  FaClock,
} from "react-icons/fa";

export default function Sidebar({ stats, onFilter, active }) {
  const items = [
    { id: "all", label: "All Books", icon: <FaBook /> },
    { id: "favorites", label: "Favorites", icon: <FaHeart /> },
    { id: "reading", label: "Currently Reading", icon: <FaReadme /> },
    { id: "completed", label: "Completed", icon: <FaCheckCircle /> },
    { id: "toread", label: "Want to Read", icon: <FaClock /> },
  ];

  return (
    <aside className="left-sidebar">
      <nav className="sidebar-nav" aria-label="Library navigation">
        {items.map((it) => (
          <div
            key={it.id}
            className={`nav-item ${active === it.id ? "active" : ""}`}
            onClick={() => onFilter(it.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter") onFilter(it.id);
            }}
          >
            <span className="nav-icon" aria-hidden>
              {it.icon}
            </span>
            <span className="nav-label">{it.label}</span>
            <span className="nav-count">
              {it.id === "all"
                ? stats.total
                : it.id === "favorites"
                ? stats.favorites
                : it.id === "reading"
                ? stats.reading
                : it.id === "completed"
                ? stats.completed
                : it.id === "toread"
                ? stats.toread
                : ""}
            </span>
          </div>
        ))}

        <hr style={{ opacity: 0.06, margin: "12px 0" }} />
      </nav>
    </aside>
  );
}
