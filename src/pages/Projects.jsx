import { useState } from "react";

import { useApp } from "../context/AppContext";
import { useNotifications } from "../context/NotificationContext";

import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";

const Projects = () => {
  const {
    projects,
    addProject,
    updateProject,
    deleteProject,
  } = useApp();

  const {
    addNotification,
  } = useNotifications();

  const [
    isModalOpen,
    setIsModalOpen,
  ] = useState(false);

  const [
    editingProject,
    setEditingProject,
  ] = useState(null);

  const handleAddProject = () => {
    setEditingProject(null);
    setIsModalOpen(true);
  };

  const handleEditProject = (
    project
  ) => {
    setEditingProject(project);
    setIsModalOpen(true);
  };

  const handleSubmit = (project) => {
    if (editingProject) {
      updateProject(project);

      addNotification({
        title: "Project Updated",
        message: `${project.name} was updated successfully.`,
        type: "info",
      });
    } else {
      addProject(project);

      addNotification({
        title: "Project Created",
        message: `${project.name} was added successfully.`,
        type: "success",
      });
    }

    setIsModalOpen(false);
    setEditingProject(null);
  };

  const handleDelete = (id) => {
    const project = projects.find(
      (project) => project.id === id
    );

    deleteProject(id);

    addNotification({
      title: "Project Deleted",
      message: `${project?.name} was deleted.`,
      type: "warning",
    });
  };

  return (
    <div>

      {/* Header */}

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">

        <div>

          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Projects
          </h1>

          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Manage all your projects.
          </p>

        </div>

        <button
          onClick={handleAddProject}
          className="w-full sm:w-auto bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Add Project
        </button>

      </div>

      {/* Projects */}

      {projects.length === 0 ? (

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow p-10 text-center transition-colors">

          <p className="text-gray-500 dark:text-gray-400">
            No projects found.
          </p>

        </div>

      ) : (

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {projects.map(
            (project) => (

              <ProjectCard
                key={project.id}
                project={project}
                onEdit={handleEditProject}
                onDelete={handleDelete}
              />

            )
          )}

        </div>

      )}

      {/* Modal */}

      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProject(null);
        }}
        onSubmit={handleSubmit}
        editingProject={editingProject}
      />

    </div>
  );
};

export default Projects;