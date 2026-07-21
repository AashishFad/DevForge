import { Link } from "react-router-dom";
import { useMemo } from "react";
import { useApp } from "../context/AppContext";
import { useGithub } from "../context/GithubContext";
import { FiGithub, FiStar, FiFolder, FiLayers, FiClock } from "react-icons/fi";
import StatsCard from "../components/StatsCard";
import ProjectPreview from "../components/ProjectPreview";
import TaskPreview from "../components/TaskPreview";
const Dashboard = () => {
  const {
    projects,
    tasks,
    notes,
  } = useApp();
  const { username, profileData, repos } = useGithub();
  const githubStats = useMemo(() => {
    if (!repos || repos.length === 0) {
      return { totalStars: 0, mostUsedLanguage: "N/A", recentlyUpdated: null };
    }
    const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
    const reposWithLanguage = repos.filter((r) => r.language);
    const langMap = {};
    reposWithLanguage.forEach((r) => {
      langMap[r.language] = (langMap[r.language] || 0) + 1;
    });
    let mostUsedLanguage = "N/A";
    let maxCount = 0;
    Object.keys(langMap).forEach((lang) => {
      if (langMap[lang] > maxCount) {
        maxCount = langMap[lang];
        mostUsedLanguage = lang;
      }
    });
    const sorted = [...repos].sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
    const recentlyUpdated = sorted.length > 0 ? sorted[0] : null;
    return {
      totalStars,
      mostUsedLanguage,
      recentlyUpdated,
    };
  }, [repos]);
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
    
      {/* Notes & GitHub Overview */}
     
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        {/* Notes Overview */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow p-6 transition-colors flex flex-col justify-between">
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
          <div className="flex justify-between items-end mt-4">
            <Link
              to="/notes"
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              View Notes
            </Link>
            
            </div>
          </div>
        </div>
          <div className="text-4xl">
            📝
        {/* GitHub Overview */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow p-6 transition-colors flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <FiGithub size={20} /> GitHub Integration
            </h2>
            {!username ? (
              <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
                No GitHub account connected. Link your profile to monitor repository statistics and language distribution.
              </p>
            ) : (
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-2">
                  <img
                    src={profileData?.avatar_url}
                    alt={username}
                    className="w-8 h-8 rounded-full border dark:border-slate-700"
                  />
                  <div>
                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                      {profileData?.name || username}
                    </p>
                    <p className="text-xs text-blue-600 dark:text-blue-400">
                      @{username}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-gray-100 dark:border-slate-700/50 text-xs">
                  <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                    <FiFolder className="text-emerald-500" size={13} />
                    <span>Repos: <strong>{profileData?.public_repos || repos.length}</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                    <FiStar className="text-yellow-500" size={13} />
                    <span>Stars: <strong>{githubStats.totalStars}</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 col-span-2">
                    <FiLayers className="text-purple-500" size={13} />
                    <span>Main Language: <strong>{githubStats.mostUsedLanguage}</strong></span>
                  </div>
                  {githubStats.recentlyUpdated && (
                    <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 col-span-2 truncate">
                      <FiClock className="text-blue-500 shrink-0" size={13} />
                      <span className="truncate">
                        Active: <strong className="text-gray-700 dark:text-gray-300">{githubStats.recentlyUpdated.name}</strong>
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
          <div className="flex justify-between items-end mt-4">
            <Link
              to="/github"
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              {username ? "View GitHub Analytics" : "Connect GitHub"}
            </Link>
            <div className="text-4xl">
              🐙
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
