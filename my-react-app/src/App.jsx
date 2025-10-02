// src/App.jsx
import { useState, useEffect } from "react";
import "./index.css";

function App() {
  // 1) Estado inicial cargado desde localStorage
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [newTask, setNewTask] = useState("");

  // 2) Estados para edición
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingTaskText, setEditingTaskText] = useState("");

  // 3) Estado para el filtro: 'all' | 'active' | 'completed'
  const [filter, setFilter] = useState("all");

  // Guardar en localStorage cuando cambien las tareas
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Añadir nueva tarea
  const addTask = () => {
    if (newTask.trim() === "") return;
    const task = {
      id: Date.now(),
      text: newTask.trim(),
      completed: false,
    };
    setTasks([...tasks, task]);
    setNewTask("");
  };

  // Alternar completado (checkbox)
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Eliminar tarea
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Iniciar edición (doble clic en el texto)
  const startEditing = (task) => {
    setEditingTaskId(task.id);
    setEditingTaskText(task.text);
  };

  // Cancelar edición (por ejemplo con Escape)
  const cancelEditing = () => {
    setEditingTaskId(null);
    setEditingTaskText("");
  };

  // Guardar edición
  const saveEditing = () => {
    if (editingTaskText.trim() === "") {
      // Si quedó vacío, cancelar la edición sin guardar
      cancelEditing();
      return;
    }

    setTasks(
      tasks.map((task) =>
        task.id === editingTaskId ? { ...task, text: editingTaskText.trim() } : task
      )
    );
    cancelEditing();
  };

  // Filtrado: crear array derivado según el filtro seleccionado
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true; // 'all'
  });

  return (
    <div className="app">
      <h1>Lista de Tareas</h1>

      <div className="task-input">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Escribe una nueva tarea..."
          onKeyDown={(e) => {
            if (e.key === "Enter") addTask();
          }}
        />
        <button onClick={addTask}>Añadir</button>
      </div>

      {/* Botones de filtro */}
      <div className="filters" style={{ margin: "12px 0" }}>
        <button
          className={filter === "all" ? "filter-btn active" : "filter-btn"}
          onClick={() => setFilter("all")}
        >
          Todas
        </button>
        <button
          className={filter === "active" ? "filter-btn active" : "filter-btn"}
          onClick={() => setFilter("active")}
        >
          Pendientes
        </button>
        <button
          className={filter === "completed" ? "filter-btn active" : "filter-btn"}
          onClick={() => setFilter("completed")}
        >
          Completadas
        </button>
      </div>

      <ul className="task-list">
        {filteredTasks.length === 0 ? (
          <li className="empty">No hay tareas que mostrar</li>
        ) : (
          filteredTasks.map((task) => (
            <li key={task.id} className={task.completed ? "completed" : ""}>
              {/* checkbox para marcar completado */}
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                aria-label={`Marcar ${task.text} como completada`}
              />

              {/* edición: input cuando la tarea está en modo edición, si no -> span */}
              {editingTaskId === task.id ? (
                <input
                  type="text"
                  value={editingTaskText}
                  onChange={(e) => setEditingTaskText(e.target.value)}
                  onBlur={saveEditing}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") saveEditing();
                    if (e.key === "Escape") cancelEditing();
                  }}
                  autoFocus
                />
              ) : (
                <span
                  onDoubleClick={() => startEditing(task)}
                  style={{ cursor: "pointer", userSelect: "none", marginLeft: 8 }}
                  title="Doble clic para editar"
                >
                  {task.text}
                </span>
              )}

              <button className="delete-btn" onClick={() => deleteTask(task.id)}>
                ❌
              </button>
            </li>
          ))
        )}
      </ul>

      <footer>
        <p>Made by: Felipe Rincón y Juan Molano 👾</p>
      </footer>
    </div>
  );
}

export default App;