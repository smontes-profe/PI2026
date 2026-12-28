import React, { useState } from "react";

// Task component
function Task({ task, onToggle, onDelete }) {
  return (
    <div
      className={`group flex items-center gap-3 p-4 rounded-xl border transition-all ${
        task.completed
          ? "bg-zinc-900/30 border-zinc-800/50"
          : "bg-zinc-900/50 border-zinc-800"
      }`}
    >
      <button
        onClick={() => onToggle(task.id)}
        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
          task.completed
            ? "bg-cyan-500 border-cyan-500"
            : "border-zinc-600 hover:border-cyan-500"
        }`}
      >
        {task.completed && (
          <svg
            className="w-3 h-3 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        )}
      </button>

      <span
        className={`flex-1 ${task.completed ? "text-zinc-500 line-through" : "text-white"}`}
      >
        {task.text}
      </span>

      <button
        onClick={() => onDelete(task.id)}
        className="opacity-0 group-hover:opacity-100 p-1 text-zinc-500 hover:text-red-400 transition-all"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  );
}

// Stats component
function Stats({ tasks }) {
  const completed = tasks.filter((t) => t.completed).length;
  const total = tasks.length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 text-center">
        <p className="text-2xl font-bold text-cyan-400">{total}</p>
        <p className="text-xs text-zinc-500">Total</p>
      </div>
      <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 text-center">
        <p className="text-2xl font-bold text-emerald-400">{completed}</p>
        <p className="text-xs text-zinc-500">Done</p>
      </div>
      <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 text-center">
        <p className="text-2xl font-bold text-amber-400">{percentage}%</p>
        <p className="text-xs text-zinc-500">Progress</p>
      </div>
    </div>
  );
}

// Main App
export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Learn React hooks", completed: true },
    { id: 2, text: "Build a todo app", completed: true },
    { id: 3, text: "Add Tailwind styling", completed: false },
    { id: 4, text: "Deploy to production", completed: false },
  ]);
  const [newTask, setNewTask] = useState("");

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    setTasks([
      ...tasks,
      { id: Date.now(), text: newTask.trim(), completed: false },
    ]);
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="relative bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-3xl p-8 shadow-2xl">
          {/* Glow */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative">
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/25">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold">React Todo</h1>
                <p className="text-sm text-zinc-400">Stay productive</p>
              </div>
            </div>

            {/* Stats */}
            <Stats tasks={tasks} />

            {/* Add Task Form */}
            <form onSubmit={addTask} className="mb-6">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  placeholder="Add a new task..."
                  className="flex-1 px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-xl text-white placeholder:text-zinc-500 focus:outline-none focus:border-cyan-500 transition-colors"
                />
                <button
                  type="submit"
                  className="px-4 py-3 bg-cyan-500 rounded-xl font-semibold hover:bg-cyan-600 transition-colors active:scale-95"
                >
                  Add
                </button>
              </div>
            </form>

            {/* Task List */}
            <div className="space-y-2">
              {tasks.length === 0 ? (
                <p className="text-center text-zinc-500 py-8">
                  No tasks yet. Add one above!
                </p>
              ) : (
                tasks.map((task) => (
                  <Task
                    key={task.id}
                    task={task}
                    onToggle={toggleTask}
                    onDelete={deleteTask}
                  />
                ))
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-zinc-600 text-xs mt-6">
          Built with React & Tailwind CSS
        </p>
      </div>
    </div>
  );
}
