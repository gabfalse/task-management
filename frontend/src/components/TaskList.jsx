import React from "react";

export default function TaskList({ tasks, onToggle, onDelete }) {
  if (!tasks.length) return <p>Tidak ada task.</p>;

  return (
    <div>
      {tasks.map((t) => (
        <div
          key={t.id}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: t.completed ? "#e0ffe0" : "#f3f3f3",
            marginBottom: 8,
            padding: 10,
            borderRadius: 8,
          }}
        >
          <div>
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => onToggle(t.id, t.completed)}
            />
            <span
              style={{
                marginLeft: 10,
                textDecoration: t.completed ? "line-through" : "none",
                color: t.completed ? "gray" : "black",
              }}
            >
              {t.title} ({t.priority})
            </span>
          </div>
          <button
            onClick={() => onDelete(t.id)}
            style={{
              border: "none",
              background: "tomato",
              color: "white",
              borderRadius: 8,
              padding: "5px 10px",
              cursor: "pointer",
            }}
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
