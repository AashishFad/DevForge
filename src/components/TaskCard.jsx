import { useState } from "react";

import {
  FiCheckCircle,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";

import { motion } from "framer-motion";

import ConfirmModal from "./ui/ConfirmModal";

const priorityStyles = {
  High: "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400",
  Medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400",
  Low: "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400",
};

const TaskCard = ({
  task,
  onEdit,
  onDelete,
  onToggle,
}) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
        className="rounded-xl bg-white p-5 shadow-md transition-colors hover:shadow-lg dark:bg-slate-800 dark:hover:shadow-slate-950/40"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                  priorityStyles[task.priority] ||
                  priorityStyles.Medium
                }`}
              >
                {task.priority || "Medium"}
              </span>

              {task.completed && (
                <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700 dark:bg-green-500/10 dark:text-green-400">
                  Completed
                </span>
              )}
            </div>

            <h2
              className={`break-words text-lg font-semibold ${
                task.completed
                  ? "text-gray-400 line-through"
                  : "text-gray-900 dark:text-white"
              }`}
            >
              {task.title}
            </h2>

            {task.description && (
              <p className="mt-2 break-words text-gray-500 dark:text-gray-400">
                {task.description}
              </p>
            )}
          </div>

          <div className="flex shrink-0 gap-3">
            <button
              type="button"
              aria-label={
                task.completed
                  ? "Mark task as pending"
                  : "Mark task as completed"
              }
              onClick={() => onToggle(task.id)}
            >
              <FiCheckCircle
                size={20}
                className={`transition ${
                  task.completed
                    ? "text-green-600"
                    : "text-gray-400 hover:text-green-500"
                }`}
              />
            </button>

            <button
              type="button"
              aria-label="Edit task"
              onClick={() => onEdit(task)}
            >
              <FiEdit2
                size={18}
                className="text-blue-600 transition hover:text-blue-800"
              />
            </button>

            <button
              type="button"
              aria-label="Delete task"
              onClick={() => setShowDeleteModal(true)}
            >
              <FiTrash2
                size={18}
                className="text-red-600 transition hover:text-red-800"
              />
            </button>
          </div>
        </div>
      </motion.div>

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={() => {
          onDelete(task.id);
          setShowDeleteModal(false);
        }}
        title="Delete Task"
        message={`Are you sure you want to delete "${task.title}"?`}
      />
    </>
  );
};

export default TaskCard;
