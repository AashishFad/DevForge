import { useState } from "react";

import {
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";

import { motion } from "framer-motion";

import ConfirmModal from "./ui/ConfirmModal";

const ProjectCard = ({
  project,
  onEdit,
  onDelete,
}) => {
  const [
    showDeleteModal,
    setShowDeleteModal,
  ] = useState(false);

  const {
    name,
    technology,
    progress,
    status,
  } = project;

  return (
    <>
      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        exit={{
          opacity: 0,
          y: -30,
        }}
        whileHover={{
          scale: 1.03,
        }}
        transition={{
          duration: 0.3,
        }}
        className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-5 hover:shadow-lg dark:hover:shadow-slate-950/40 transition-colors"
      >

        <div className="flex justify-between items-start">

          <div>

            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              {name}
            </h2>

            <p className="text-gray-500 dark:text-gray-400 mt-2">
              {technology}
            </p>

          </div>

          <div className="flex gap-3">

            <button
              onClick={() =>
                onEdit(project)
              }
            >
              <FiEdit2
                className="text-blue-600 hover:text-blue-800 transition cursor-pointer"
                size={18}
              />
            </button>

            <button
              onClick={() =>
                setShowDeleteModal(true)
              }
            >
              <FiTrash2
                className="text-red-600 hover:text-red-800 transition cursor-pointer"
                size={18}
              />
            </button>

          </div>

        </div>

        <div className="mt-5">

          <div className="flex justify-between mb-2 text-gray-900 dark:text-white">

            <span>
              Progress
            </span>

            <span>
              {progress}%
            </span>

          </div>

          <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-3">

            <div
              className="bg-blue-600 h-3 rounded-full transition-all duration-500"
              style={{
                width: `${progress}%`,
              }}
            />

          </div>

        </div>

        <p className="mt-4 text-sm font-medium text-blue-600 dark:text-blue-400">
          {status}
        </p>

      </motion.div>

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() =>
          setShowDeleteModal(false)
        }
        onConfirm={() => {
          onDelete(project.id);

          setShowDeleteModal(false);
        }}
        title="Delete Project"
        message={`Are you sure you want to delete "${name}"?`}
      />

    </>
  );
};

export default ProjectCard;