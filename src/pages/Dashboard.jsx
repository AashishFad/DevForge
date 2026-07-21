import { Link } from "react-router-dom";
import { useMemo } from "react";

import { useApp } from "../context/AppContext";

import StatsCard from "../components/StatsCard";
import ProjectPreview from "../components/ProjectPreview";
import TaskPreview from "../components/TaskPreview";

const Dashboard = () => {
  const {
    projects,
    tasks,
    notes,
  } = useApp();

  const stats = useMemo(() => {
    const completedTasks =
      tasks.filter(
        (task) => task.completed
      ).length;

    const pendingTasks =
      tasks.filter(
        (task) => !task.completed
      ).length;

    const completedProjects =
      projects.filter(
        (project) =>
          project.status === "Completed"
      ).length;

    const inProgressProjects =
      projects.filter(
        (project) =>
          project.status === "In Progress"
      ).length;

    const pinnedNotes =
      notes.filter(
        (note) => note.pinned
      ).length;

    return [
      {
        title: "Total Projects",
        value: projects.length,
      },
      {
        title: "Active Projects",
        value: inProgressProjects,
      },
      {
        title: "Completed Tasks",
        value: completedTasks,
      },
      {
        title: "Pinned Notes",
        value: pinnedNotes,
      },
    ];
  }, [projects, tasks, notes]);

  const recentProjects =
    [...projects]
      .slice(-3)
      .reverse();

  const recentTasks =
    [...tasks]
      .slice(-3)
      .reverse();

  const completedTasks =
    tasks.filter(
      (task) => task.completed
    ).length;

  const taskCompletionPercentage =
    tasks.length > 0
      ? Math.round(
          (completedTasks /
            tasks.length) *
            100
        )
      : 0;

  return (
    <div>

      {/* Header */}

      <div className="mb-8">

        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Dashboard
        </h1>

        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Welcome back to VeyForge.
          Here's your productivity overview.
        </p>

      </div>

      {/* Stats */}

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

        {stats.map((stat) => (
          <StatsCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
          />
        ))}

      </div>

      {/* Task Progress */}

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow p-6 mb-6 transition-colors">

        <div className="flex justify-between items-center mb-3">

          <div>

            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Task Completion
            </h2>

            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Track your overall productivity.
            </p>

          </div>

          <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {taskCompletionPercentage}%
          </span>

        </div>

        <div className="w-full h-3 bg-gray-200 dark:bg-slate-700 rounded-full">

          <div
            className="h-3 bg-blue-600 rounded-full transition-all duration-500"
            style={{
              width: `${taskCompletionPercentage}%`,
            }}
          />

        </div>

        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
          {completedTasks} of {tasks.length} tasks completed.
        </p>

      </div>

      {/* Projects and Tasks */}

      <div className="grid lg:grid-cols-2 gap-6">

        {/* Recent Projects */}

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow p-6 transition-colors">

          <div className="flex justify-between items-center mb-5">

            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Recent Projects
            </h2>

            <Link
              to="/projects"
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              View All
            </Link>

          </div>

          {recentProjects.length === 0 ? (

            <p className="text-gray-500 dark:text-gray-400">
              No projects yet.
            </p>

          ) : (

            <div className="space-y-4">

              {recentProjects.map(
                (project) => (

                  <ProjectPreview
                    key={project.id}
                    project={project}
                  />

                )
              )}

            </div>

          )}

        </div>

        {/* Recent Tasks */}

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow p-6 transition-colors">

          <div className="flex justify-between items-center mb-5">

            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Recent Tasks
            </h2>

            <Link
              to="/tasks"
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              View All
            </Link>

          </div>

          {recentTasks.length === 0 ? (

            <p className="text-gray-500 dark:text-gray-400">
              No tasks yet.
            </p>

          ) : (

            <div className="space-y-4">

              {recentTasks.map(
                (task) => (

                  <TaskPreview
                    key={task.id}
                    task={task}
                  />

                )
              )}

            </div>

          )}

        </div>

      </div>

      {/* Notes Overview */}

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow p-6 mt-6 transition-colors">

        <div className="flex justify-between items-center">

          <div>

            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Notes Overview
            </h2>

            <p className="text-gray-500 dark:text-gray-400 mt-2">

              You currently have{" "}

              <span className="font-semibold text-blue-600 dark:text-blue-400">
                {notes.length}
              </span>{" "}

              notes saved in VeyForge.

            </p>

          </div>

          <div className="text-4xl">
            📝
          </div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;