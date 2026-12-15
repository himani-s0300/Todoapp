
import { useEffect, useState } from "react";
import API from "../services/api";

function TaskSkeleton() {
  return (
    <div className="task-skeleton-list">
      {[1, 2, 3].map((item) => (
        <div className="task-skeleton" key={item}>
          <div className="skeleton-circle"></div>

          <div className="skeleton-content">
            <div className="skeleton-title"></div>
            <div className="skeleton-description"></div>
            <div className="skeleton-date"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Dashboard({ user, token, onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editingTask, setEditingTask] = useState(null);

  const authConfig = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/tasks", authConfig);
      setTasks(response.data.tasks || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load tasks."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [token]);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setDueDate("");
    setPriority("Medium");
    setEditingTask(null);
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);

    try {
      await API.post(
        "/tasks",
        {
          title: title.trim(),
          description: description.trim(),
          ...(dueDate ? { dueDate } : {}),
          priority
        },
        authConfig
      );

      resetForm();
      setSuccess("Task added successfully!");
      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to add task."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEditClick = (task) => {
    setEditingTask(task);
    setTitle(task.title);
    setDescription(task.description || "");
    setDueDate(
      task.dueDate
        ? new Date(task.dueDate).toISOString().slice(0, 10)
        : ""
    );
    setPriority(task.priority || "Medium");

    setError("");
    setSuccess("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUpdateTask = async (e) => {
    e.preventDefault();

    if (!editingTask) return;

    setError("");
    setSuccess("");
    setSaving(true);

    try {
      await API.patch(
        `/tasks/${editingTask._id}`,
        {
          title: title.trim(),
          description: description.trim(),
          dueDate: dueDate || null,
          priority
        },
        authConfig
      );

      resetForm();
      setSuccess("Task updated successfully!");
      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update task."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleToggleTask = async (task) => {
    try {
      setError("");
      setSuccess("");

      await API.patch(
        `/tasks/${task._id}`,
        { isCompleted: !task.isCompleted },
        authConfig
      );

      await fetchTasks();
      setSuccess("Task status updated!");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update task."
      );
    }
  };

  const handleDeleteTask = async (taskId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await API.delete(`/tasks/${taskId}`, authConfig);

      if (editingTask?._id === taskId) {
        resetForm();
      }

      setSuccess("Task deleted successfully!");
      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete task."
      );
    }
  };

  // TASK STATISTICS
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.isCompleted
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  // TASK COMPLETION PERCENTAGE
  const progressPercentage =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  // PRIORITY COUNTERS
  const highPriorityCount = tasks.filter(
    (task) => task.priority === "High"
  ).length;

  const mediumPriorityCount = tasks.filter(
    (task) => task.priority === "Medium"
  ).length;

  const lowPriorityCount = tasks.filter(
    (task) => task.priority === "Low"
  ).length;

  // FILTER TASKS BY STATUS OR PRIORITY AND SEARCH
  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "completed" && task.isCompleted) ||
      (filter === "pending" && !task.isCompleted) ||
      (filter === "priority-high" && task.priority === "High") ||
      (filter === "priority-medium" && task.priority === "Medium") ||
      (filter === "priority-low" && task.priority === "Low");

    const search = searchTerm.trim().toLowerCase();

    const matchesSearch =
      task.title.toLowerCase().includes(search) ||
      (task.description || "").toLowerCase().includes(search);

    return matchesFilter && matchesSearch;
  });

  // SORT FILTERED TASKS
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === "newest") {
      return (
        new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
      );
    }

    if (sortBy === "oldest") {
      return (
        new Date(a.createdAt || 0) - new Date(b.createdAt || 0)
      );
    }

    if (sortBy === "dueDate") {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;

      return new Date(a.dueDate) - new Date(b.dueDate);
    }

    if (sortBy === "priority") {
      const priorityOrder = {
        High: 3,
        Medium: 2,
        Low: 1
      };

      return (
        (priorityOrder[b.priority] || 0) -
        (priorityOrder[a.priority] || 0)
      );
    }

    return 0;
  });

  const getFilterTitle = () => {
    const titles = {
      all: "All Tasks",
      pending: "Pending Tasks",
      completed: "Completed Tasks",
      "priority-high": "High Priority Tasks",
      "priority-medium": "Medium Priority Tasks",
      "priority-low": "Low Priority Tasks"
    };

    return titles[filter] || "All Tasks";
  };

  const formatDate = (date) => {
    if (!date) return "No due date";
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-icon">✓</span>
          <span>TaskFlow</span>
        </div>

        <p className="sidebar-label">MENU</p>

        <nav className="sidebar-nav">
          <button
            className={filter === "all" ? "nav-item active" : "nav-item"}
            onClick={() => setFilter("all")}
          >
            <span>▦</span> All Tasks
            <span className="priority-count">{totalTasks}</span>
          </button>

          <button
            className={filter === "pending" ? "nav-item active" : "nav-item"}
            onClick={() => setFilter("pending")}
          >
            <span>◷</span> Pending Tasks
            <span className="priority-count">{pendingTasks}</span>
          </button>

          <button
            className={filter === "completed" ? "nav-item active" : "nav-item"}
            onClick={() => setFilter("completed")}
          >
            <span>✓</span> Completed Tasks
            <span className="priority-count">{completedTasks}</span>
          </button>

          <p className="sidebar-label priority-menu-label">
            PRIORITY
          </p>

          <button
            className={
              filter === "priority-high"
                ? "nav-item active"
                : "nav-item"
            }
            onClick={() => setFilter("priority-high")}
          >
            <span className="priority-menu-icon high-dot">●</span>
            High Priority
            <span className="priority-count high-count">
              {highPriorityCount}
            </span>
          </button>

          <button
            className={
              filter === "priority-medium"
                ? "nav-item active"
                : "nav-item"
            }
            onClick={() => setFilter("priority-medium")}
          >
            <span className="priority-menu-icon medium-dot">●</span>
            Medium Priority
            <span className="priority-count medium-count">
              {mediumPriorityCount}
            </span>
          </button>

          <button
            className={
              filter === "priority-low"
                ? "nav-item active"
                : "nav-item"
            }
            onClick={() => setFilter("priority-low")}
          >
            <span className="priority-menu-icon low-dot">●</span>
            Low Priority
            <span className="priority-count low-count">
              {lowPriorityCount}
            </span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <p>Stay organized.</p>
          <p>One task at a time.</p>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <div>
            <p className="topbar-label">YOUR WORKSPACE</p>
            <h1>My Dashboard</h1>
          </div>

          <div className="user-area">
            <div className="user-avatar">
              {user?.username?.charAt(0).toUpperCase()}
            </div>

            <div className="user-details">
              <strong>{user?.username}</strong>
              <span>Personal Account</span>
            </div>

            <button className="logout-button" onClick={onLogout}>
              Logout
            </button>
          </div>
        </header>

        <section className="welcome-section">
          <div>
            <p className="welcome-small">WELCOME BACK</p>
            <h2>Hello, {user?.username}! 👋</h2>
            <p>Let's make today productive.</p>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon total-icon">▦</div>
            <p>Total Tasks</p>
            <h3>{totalTasks}</h3>
          </div>

          <div className="stat-card">
            <div className="stat-icon pending-icon">◷</div>
            <p>Pending Tasks</p>
            <h3>{pendingTasks}</h3>
          </div>

          <div className="stat-card">
            <div className="stat-icon completed-icon">✓</div>
            <p>Completed Tasks</p>
            <h3>{completedTasks}</h3>
          </div>
        </section>

        {/* TASK COMPLETION PROGRESS */}
        <section className="progress-card">
          <div className="progress-heading">
            <div>
              <p className="progress-label">YOUR PRODUCTIVITY</p>
              <h3>Task Completion Progress</h3>
            </div>

            <div className="progress-percentage">
              {progressPercentage}%
            </div>
          </div>

          <div
            className="progress-track"
            role="progressbar"
            aria-label="Task completion progress"
            aria-valuenow={progressPercentage}
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <div
              className="progress-fill"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

          <div className="progress-footer">
            <span>
              {completedTasks} of {totalTasks} tasks completed
            </span>

            <span>
              {totalTasks === 0
                ? "Add your first task to get started!"
                : progressPercentage === 100
                ? "Amazing! All tasks completed!"
                : `${pendingTasks} tasks remaining`}
            </span>
          </div>
        </section>

        <section className="content-grid">
          <div className="task-form-card">
            <div className="section-heading">
              <h3>{editingTask ? "Edit Task" : "Add New Task"}</h3>
              <p>
                {editingTask
                  ? "Update your task details."
                  : "Create a task for your day."}
              </p>
            </div>

            <form onSubmit={editingTask ? handleUpdateTask : handleAddTask}>
              <label htmlFor="task-title">Task Title</label>
              <input
                id="task-title"
                type="text"
                placeholder="What do you need to do?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={100}
                required
              />

              <label htmlFor="task-description">Description</label>
              <textarea
                id="task-description"
                placeholder="Add some details (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
              />

              <label htmlFor="task-date">Due Date</label>
              <input
                id="task-date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />

              <label htmlFor="task-priority">Task Priority</label>
              <select
                id="task-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>

              <button
                type="submit"
                className="add-task-button"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingTask
                  ? "Save Changes"
                  : "+ Add Task"}
              </button>

              {editingTask && (
                <button
                  type="button"
                  className="cancel-edit-button"
                  onClick={resetForm}
                >
                  Cancel Editing
                </button>
              )}
            </form>
          </div>

          <div className="task-list-card">
            <div className="section-heading">
              <h3>{getFilterTitle()}</h3>
              <p>{sortedTasks.length} tasks found</p>
            </div>

            {/* SEARCH TASKS */}
            <div className="task-search">
              <span className="search-icon">⌕</span>

              <input
                type="search"
                placeholder="Search tasks by title or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search tasks"
              />

              {searchTerm && (
                <button
                  type="button"
                  className="clear-search"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            {/* IMPROVED SORT TASKS */}
            <div className="task-sort">
              <div className="sort-label">
                <span className="sort-icon">↕</span>
                <label htmlFor="sort-tasks">Sort by</label>
              </div>

              <select
                id="sort-tasks"
                className="task-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="dueDate">
                  Due Date (Earliest First)
                </option>
                <option value="priority">
                  Priority (High to Low)
                </option>
              </select>
            </div>

            {error && <div className="dashboard-error">{error}</div>}
            {success && <div className="dashboard-success">{success}</div>}

            {loading ? (
              <TaskSkeleton />
            ) : sortedTasks.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">✓</div>

                <h4>
                  {searchTerm
                    ? "No matching tasks"
                    : "No tasks found"}
                </h4>

                <p>
                  {searchTerm
                    ? "Try another search word."
                    : "There are no tasks in this category yet."}
                </p>
              </div>
            ) : (
              <div className="task-list">
                {sortedTasks.map((task) => (
                  <div className="task-item" key={task._id}>
                    <input
                      type="checkbox"
                      checked={task.isCompleted}
                      onChange={() => handleToggleTask(task)}
                      aria-label={`Mark ${task.title} as ${
                        task.isCompleted ? "pending" : "completed"
                      }`}
                    />

                    <div className="task-information">
                      <h4 className={task.isCompleted ? "task-done" : ""}>
                        {task.title}
                      </h4>

                      {task.description && <p>{task.description}</p>}

                      <span className="task-date">
                        Due: {formatDate(task.dueDate)}
                      </span>

                      <span
                        className={`priority-badge priority-${(
                          task.priority || "Medium"
                        ).toLowerCase()}`}
                      >
                        {task.priority || "Medium"} Priority
                      </span>
                    </div>

                    <button
                      className="edit-task-button"
                      onClick={() => handleEditClick(task)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-task-button"
                      onClick={() => handleDeleteTask(task._id)}
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
