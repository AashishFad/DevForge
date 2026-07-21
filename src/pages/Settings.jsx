import {
  FiUser,
  FiBell,
  FiDatabase,
  FiTrash2,
  FiSun,
  FiMoon,
} from "react-icons/fi";

import { useApp } from "../context/AppContext";
import { useNotifications } from "../context/NotificationContext";
import { useTheme } from "../context/ThemeContext";

const Settings = () => {
  const {
    projects,
    tasks,
    notes,
    clearAllData,
  } = useApp();

  const {
    notifications,
    clearNotifications,
  } = useNotifications();

  const {
    theme,
    toggleTheme,
  } = useTheme();

  const handleClearData = () => {
    const confirmed =
      window.confirm(
        "Are you sure you want to delete all projects, tasks and notes?"
      );

    if (!confirmed) return;

    clearAllData();
    clearNotifications();

    alert(
      "All application data has been cleared."
    );
  };

  return (
    <div className="max-w-4xl">

      {/* Header */}

      <div className="mb-8">

        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Settings
        </h1>

        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Manage your VeyForge preferences.
        </p>

      </div>

      {/* Profile */}

      <section className="bg-white dark:bg-slate-800 rounded-xl shadow p-4 sm:p-6 mb-6 transition-colors">

        <div className="flex items-center gap-3 mb-6">

          <div className="p-3 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-lg">
            <FiUser size={22} />
          </div>

          <div>

            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Profile
            </h2>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              Your personal information
            </p>

          </div>

        </div>

        <div className="grid sm:grid-cols-2 gap-5">

          <div>

            <label className="block text-sm font-medium mb-2 text-gray-900 dark:text-white">
              Name
            </label>

            <input
              type="text"
              value="Aashish"
              readOnly
              className="w-full border dark:border-slate-700 rounded-lg px-4 py-2 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white outline-none"
            />

          </div>

          <div>

            <label className="block text-sm font-medium mb-2 text-gray-900 dark:text-white">
              Role
            </label>

            <input
              type="text"
              value="Developer"
              readOnly
              className="w-full border dark:border-slate-700 rounded-lg px-4 py-2 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white outline-none"
            />

          </div>

        </div>

      </section>

      {/* Appearance */}

      <section className="bg-white dark:bg-slate-800 rounded-xl shadow p-4 sm:p-6 mb-6 transition-colors">

        <div className="flex items-center gap-3 mb-6">

          <div className="p-3 bg-yellow-100 dark:bg-yellow-900/40 text-yellow-600 dark:text-yellow-400 rounded-lg">

            {theme === "light" ? (
              <FiSun size={22} />
            ) : (
              <FiMoon size={22} />
            )}

          </div>

          <div>

            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Appearance
            </h2>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              Customize your application theme
            </p>

          </div>

        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

          <div>

            <p className="font-medium text-gray-900 dark:text-white">
              {theme === "light"
                ? "Light Mode"
                : "Dark Mode"}
            </p>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              Switch between light and dark appearance.
            </p>

          </div>

          <button
            onClick={toggleTheme}
            className="flex items-center justify-center gap-2 px-4 py-2 border dark:border-slate-600 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 text-gray-900 dark:text-white w-full sm:w-auto"
          >

            {theme === "light" ? (
              <>
                <FiMoon size={18} />
                Dark Mode
              </>
            ) : (
              <>
                <FiSun size={18} />
                Light Mode
              </>
            )}

          </button>

        </div>

      </section>

      {/* Notifications */}

      <section className="bg-white dark:bg-slate-800 rounded-xl shadow p-4 sm:p-6 mb-6 transition-colors">

        <div className="flex items-center gap-3 mb-6">

          <div className="p-3 bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 rounded-lg">
            <FiBell size={22} />
          </div>

          <div>

            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Notifications
            </h2>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              Manage your notification data
            </p>

          </div>

        </div>

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">

          <div>

            <p className="font-medium text-gray-900 dark:text-white">
              Stored Notifications
            </p>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              {notifications.length} notifications currently stored.
            </p>

          </div>

          <button
            onClick={clearNotifications}
            className="px-4 py-2 border border-red-500 text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 w-full sm:w-auto"
          >
            Clear Notifications
          </button>

        </div>

      </section>

      {/* Data Overview */}

      <section className="bg-white dark:bg-slate-800 rounded-xl shadow p-4 sm:p-6 mb-6 transition-colors">

        <div className="flex items-center gap-3 mb-6">

          <div className="p-3 bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400 rounded-lg">
            <FiDatabase size={22} />
          </div>

          <div>

            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Data Overview
            </h2>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              Your current application data
            </p>

          </div>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

          <div className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4 text-center">

            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {projects.length}
            </p>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              Projects
            </p>

          </div>

          <div className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4 text-center">

            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {tasks.length}
            </p>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              Tasks
            </p>

          </div>

          <div className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4 text-center">

            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {notes.length}
            </p>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              Notes
            </p>

          </div>

        </div>

      </section>

      {/* Danger Zone */}

      <section className="bg-white dark:bg-slate-800 rounded-xl shadow p-4 sm:p-6 border border-red-200 dark:border-red-900/50 transition-colors">

        <div className="flex items-center gap-3 mb-6">

          <div className="p-3 bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 rounded-lg">
            <FiTrash2 size={22} />
          </div>

          <div>

            <h2 className="text-lg font-semibold text-red-600 dark:text-red-400">
              Danger Zone
            </h2>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              Permanently delete your application data
            </p>

          </div>

        </div>

        <button
          onClick={handleClearData}
          className="bg-red-600 text-white px-5 py-3 rounded-lg hover:bg-red-700 w-full sm:w-auto"
        >
          Clear All Application Data
        </button>

      </section>

    </div>
  );
};

export default Settings;