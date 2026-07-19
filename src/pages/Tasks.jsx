import { useMemo, useState } from "react";

import { FiCheckCircle, FiClock, FiList, FiPlus } from "react-icons/fi";

import { useApp } from "../context/AppContext";
import { useNotifications } from "../context/NotificationContext";

import TaskCard from "../components/TaskCard";
import TaskModal from "../components/TaskModal";

const Tasks = () => {
  const {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
  } = useApp();

  const { addNotification } = useNotifications();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState("all");

  const filteredTasks = useMemo(() => {
    if (filter === "completed") {
      return tasks.filter((task) => task.completed);
    }

    if (filter === "pending") {
      return tasks.filter((task) => !task.completed);
    }

    return tasks;
  }, [filter, tasks]);

  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = tasks.length - completedCount;

  const openAddModal = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const handleSubmit = (task) => {
    if (editingTask) {
      updateTask(task);

      addNotification({
        title: "Task Updated",
        message: `${task.title} was updated successfully.`,
        type: "info",
      });
    } else {
      addTask(task);

      addNotification({
        title: "Task Created",
        message: `${task.title} was added successfully.`,
        type: "success",
      });
    }

    closeModal();
  };

  const handleDelete = (id) => {
    const task = tasks.find((item) => item.id === id);

    deleteTask(id);

    addNotification({
      title: "Task Deleted",
      message: `${task?.title || "Task"} was deleted.`,
      type: "warning",
    });
  };

  const handleToggle = (id) => {
    const task = tasks.find((item) => item.id === id);

    toggleTask(id);

    if (!task?.completed) {
      addNotification({
        title: "Task Completed",
        message: `${task?.title || "Task"} was marked as completed.`,
        type: "success",
      });
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Tasks
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Manage your tasks and track your progress.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-700 sm:w-auto"
        >
          <FiPlus size={18} />
          Add Task
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-white p-5 shadow-md dark:bg-slate-800">
          <div className="flex items-center gap-3 text-gray-500 dark:text-gray-400">
            <FiList />
            <span>Total Tasks</span>
          </div>
          <p className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
            {tasks.length}
          </p>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-md dark:bg-slate-800">
          <div className="flex items-center gap-3 text-gray-500 dark:text-gray-400">
            <FiClock />
            <span>Pending</span>
          </div>
          <p className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
            {pendingCount}
          </p>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-md dark:bg-slate-800">
          <div className="flex items-center gap-3 text-gray-500 dark:text-gray-400">
            <FiCheckCircle />
            <span>Completed</span>
          </div>
          <p className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
            {completedCount}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          ["all", "All Tasks"],
          ["pending", "Pending"],
          ["completed", "Completed"],
        ].map(([value, label]) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              filter === value
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-600 hover:bg-gray-100 dark:bg-slate-800 dark:text-gray-300 dark:hover:bg-slate-700"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {filteredTasks.length === 0 ? (
        <div className="rounded-xl bg-white p-10 text-center shadow dark:bg-slate-800">
          <p className="text-gray-500 dark:text-gray-400">
            {tasks.length === 0
              ? "No tasks found. Create your first task to get started."
              : "No tasks match the selected filter."}
          </p>

          {tasks.length === 0 && (
            <button
              onClick={openAddModal}
              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              Create Your First Task
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={openEditModal}
              onDelete={handleDelete}
              onToggle={handleToggle}
            />
          ))}
        </div>
      )}

      <TaskModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={handleSubmit}
        editingTask={editingTask}
      />
    </div>
  );
};

export default Tasks;
