import React, { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ title, priority });
    setTitle("");
    setPriority("medium");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginBottom: 20,
        display: "flex",
        alignItems: "center",
        gap: 10,
      }}
    >
      <input
        type="text"
        placeholder="Tambah task futuristik..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          flex: 1,
          padding: 12,
          borderRadius: 10,
          border: "1px solid rgba(255,255,255,0.2)",
          background: "rgba(255,255,255,0.1)",
          color: "white",
          outline: "none",
        }}
      />
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        style={{
          padding: 12,
          borderRadius: 10,
          background: "rgba(255,255,255,0.1)",
          border: "1px solid rgba(255,255,255,0.2)",
          color: "white",
          outline: "none",
        }}
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button
        type="submit"
        style={{
          padding: "12px 18px",
          borderRadius: 10,
          border: "none",
          background: "linear-gradient(90deg,#38bdf8,#818cf8,#a78bfa,#f472b6)",
          color: "white",
          fontWeight: 600,
          cursor: "pointer",
          boxShadow: "0 0 10px rgba(99,102,241,0.6)",
          transition: "0.3s ease",
        }}
      >
        Add
      </button>
    </form>
  );
}
