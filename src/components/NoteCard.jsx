import { useState } from "react";

import {
  FiEdit2,
  FiTrash2,
  FiStar,
} from "react-icons/fi";

import { motion } from "framer-motion";

import ConfirmModal from "./ui/ConfirmModal";

const NoteCard = ({
  note,
  onEdit,
  onDelete,
  onTogglePin,
}) => {
  const [
    showDeleteModal,
    setShowDeleteModal,
  ] = useState(false);

  return (
    <>
      <motion.div
        initial={{
          opacity: 0,
          y: 25,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        whileHover={{
          y: -5,
        }}
        transition={{
          duration: 0.3,
        }}
        className={`bg-white dark:bg-slate-800 rounded-xl shadow-md p-5 border-l-4 transition-colors ${
          note.pinned
            ? "border-yellow-400"
            : "border-transparent"
        }`}
      >

        <div className="flex justify-between items-start gap-4">

          <div className="flex-1 min-w-0">

            <div className="flex items-center gap-2">

              <h2 className="text-xl font-semibold text-gray-900 dark:text-white break-words">
                {note.title}
              </h2>

              {note.pinned && (
                <FiStar
                  size={16}
                  className="text-yellow-500 fill-yellow-500 shrink-0"
                />
              )}

            </div>

            <p className="text-gray-500 dark:text-gray-400 mt-3 line-clamp-3 break-words">
              {note.content}
            </p>

            <span className="inline-block mt-4 text-sm bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full break-words">
              {note.category}
            </span>

          </div>

          <div className="flex gap-3 shrink-0">

            <button
              onClick={() =>
                onTogglePin(note.id)
              }
              className="hover:scale-110 transition"
            >
              <FiStar
                size={19}
                className={
                  note.pinned
                    ? "text-yellow-500 fill-yellow-500"
                    : "text-gray-400 dark:text-gray-500"
                }
              />
            </button>

            <button
              onClick={() =>
                onEdit(note)
              }
              className="hover:scale-110 transition"
            >
              <FiEdit2
                size={18}
                className="text-blue-600 dark:text-blue-400"
              />
            </button>

            <button
              onClick={() =>
                setShowDeleteModal(true)
              }
              className="hover:scale-110 transition"
            >
              <FiTrash2
                size={18}
                className="text-red-600 dark:text-red-400"
              />
            </button>

          </div>

        </div>

      </motion.div>

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() =>
          setShowDeleteModal(false)
        }
        onConfirm={() => {
          onDelete(note.id);
          setShowDeleteModal(false);
        }}
        title="Delete Note"
        message={`Are you sure you want to delete "${note.title}"?`}
      />

    </>
  );
};

export default NoteCard;