import React, { useEffect, useState } from "react";
import axios from "axios";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

const API_URL = "http://127.0.0.1:5000/api/tasks";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [focusMode, setFocusMode] = useState(false);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(API_URL);
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (newTask) => {
    try {
      await axios.post(API_URL, newTask);
      fetchTasks();
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  const toggleTask = async (id, completed) => {
    try {
      await axios.put(`${API_URL}/${id}`, { completed: !completed });
      fetchTasks();
    } catch (err) {
      console.error("Error updating task:", err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchTasks();
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const progress = tasks.length ? (completedCount / tasks.length) * 100 : 0;

  const visibleTasks = focusMode
    ? tasks.filter((t) => !t.completed).slice(0, 1)
    : tasks;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a, #1e293b, #312e81)",
        color: "white",
        padding: "40px 20px",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: 700,
          margin: "auto",
          background: "rgba(255, 255, 255, 0.05)",
          borderRadius: "20px",
          backdropFilter: "blur(12px)",
          boxShadow: "0 0 25px rgba(0, 0, 0, 0.4)",
          padding: 30,
        }}
      >
        <h1
          style={{
            textAlign: "center",
            fontWeight: 700,
            background: "linear-gradient(90deg,#60a5fa,#a78bfa)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          ⚡ Futuristic Task Manager
        </h1>

        {/* Progress Bar */}
        <div style={{ margin: "20px 0" }}>
          <div
            style={{
              height: 10,
              background: "rgba(255,255,255,0.2)",
              borderRadius: 5,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: "100%",
                background:
                  "linear-gradient(90deg, #38bdf8, #818cf8, #a78bfa, #f472b6)",
                transition: "width 0.3s ease",
              }}
            ></div>
          </div>
          <p style={{ fontSize: 14, marginTop: 6, opacity: 0.8 }}>
            {completedCount}/{tasks.length} tasks completed
          </p>
        </div>

        {/* Focus Mode Toggle */}
        <button
          onClick={() => setFocusMode(!focusMode)}
          style={{
            marginBottom: 20,
            padding: "10px 15px",
            borderRadius: 10,
            border: "none",
            cursor: "pointer",
            background: focusMode
              ? "linear-gradient(90deg,#f59e0b,#ef4444)"
              : "linear-gradient(90deg,#22c55e,#3b82f6)",
            color: "white",
            fontWeight: 600,
            transition: "0.2s ease",
            width: "100%",
          }}
        >
          {focusMode ? "Exit Focus Mode" : "Enter Focus Mode"}
        </button>

        <TaskForm onAdd={addTask} />
        <TaskList
          tasks={visibleTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
        />
      </div>
    </div>
  );
}
