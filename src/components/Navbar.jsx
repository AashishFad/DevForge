import {
  useEffect,
  useRef,
  useState,
} from "react";

import { Link } from "react-router-dom";

import {
  FiSearch,
  FiBell,
  FiUser,
  FiX,
  FiMenu,
} from "react-icons/fi";

import { useApp } from "../context/AppContext";
import { useNotifications } from "../context/NotificationContext";

import NotificationPanel from "./NotificationPanel";

const Navbar = ({
  onMenuClick,
}) => {
  const {
    projects,
    tasks,
    notes,
  } = useApp();

  const {
    notifications,
  } = useNotifications();

  const [
    search,
    setSearch,
  ] = useState("");

  const [
    showResults,
    setShowResults,
  ] = useState(false);

  const [
    showNotifications,
    setShowNotifications,
  ] = useState(false);

  const searchRef = useRef(null);

  const searchTerm =
    search.toLowerCase().trim();

  const projectResults =
    projects.filter((project) => {
      const name =
        project.name?.toLowerCase() || "";

      const technology =
        project.technology?.toLowerCase() || "";

      const status =
        project.status?.toLowerCase() || "";

      return (
        name.includes(searchTerm) ||
        technology.includes(searchTerm) ||
        status.includes(searchTerm)
      );
    });

  const taskResults =
    tasks.filter((task) => {
      const title =
        task.title?.toLowerCase() || "";

      const description =
        task.description?.toLowerCase() || "";

      const priority =
        task.priority?.toLowerCase() || "";

      return (
        title.includes(searchTerm) ||
        description.includes(searchTerm) ||
        priority.includes(searchTerm)
      );
    });

  const noteResults =
    notes.filter((note) => {
      const title =
        note.title?.toLowerCase() || "";

      const content =
        note.content?.toLowerCase() || "";

      const category =
        note.category?.toLowerCase() || "";

      return (
        title.includes(searchTerm) ||
        content.includes(searchTerm) ||
        category.includes(searchTerm)
      );
    });

  const totalResults =
    projectResults.length +
    taskResults.length +
    noteResults.length;

  const unreadCount =
    notifications.filter(
      (notification) =>
        !notification.read
    ).length;

  useEffect(() => {
    const handleClickOutside = (
      event
    ) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(
          event.target
        )
      ) {
        setShowResults(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setShowResults(false);
        setShowNotifications(false);
      }
    };

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  const handleSearchChange = (event) => {
    const value =
      event.target.value;

    setSearch(value);

    setShowResults(
      value.trim().length > 0
    );
  };

  const clearSearch = () => {
    setSearch("");
    setShowResults(false);
  };

  return (
    <header className="h-16 bg-white dark:bg-slate-950 border-b border-gray-200 dark:border-slate-800 flex items-center gap-4 px-4 md:px-6 text-gray-900 dark:text-white">

      {/* Mobile Menu Button */}

      <button
        onClick={onMenuClick}
        className="md:hidden text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
      >
        <FiMenu size={24} />
      </button>

      {/* Search */}

      <div
        ref={searchRef}
        className="relative w-full min-w-0 flex-1 md:max-w-xl"
      >

        <div className="flex items-center gap-3 bg-gray-100 dark:bg-slate-800 rounded-lg px-4 py-2">

          <FiSearch
            size={18}
            className="text-gray-500 dark:text-gray-400"
          />

          <input
            type="text"
            value={search}
            placeholder="Search projects, tasks, notes..."
            onChange={handleSearchChange}
            onFocus={() => {
              if (
                search.trim().length > 0
              ) {
                setShowResults(true);
              }
            }}
            className="bg-transparent outline-none w-full text-sm text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400"
          />

          {search && (
            <button
              onClick={clearSearch}
              className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              <FiX size={18} />
            </button>
          )}

        </div>

        {/* Search Results */}

        {showResults && (
          <div className="absolute top-12 left-0 w-full bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-gray-200 dark:border-slate-700 z-50 max-h-96 overflow-y-auto">

            {totalResults === 0 ? (

              <div className="p-5 text-center">

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  No results found for "{search}".
                </p>

              </div>

            ) : (

              <>

                {/* Projects */}

                {projectResults.length > 0 && (

                  <div className="p-3">

                    <p className="text-xs font-semibold text-gray-400 uppercase mb-2">
                      Projects
                    </p>

                    {projectResults.map(
                      (project) => (

                        <Link
                          key={project.id}
                          to="/projects"
                          onClick={clearSearch}
                          className="block px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-slate-700"
                        >

                          <p className="font-medium text-sm">
                            {project.name}
                          </p>

                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {project.technology} •{" "}
                            {project.status}
                          </p>

                        </Link>

                      )
                    )}

                  </div>

                )}

                {/* Tasks */}

                {taskResults.length > 0 && (

                  <div className="p-3 border-t border-gray-200 dark:border-slate-700">

                    <p className="text-xs font-semibold text-gray-400 uppercase mb-2">
                      Tasks
                    </p>

                    {taskResults.map(
                      (task) => (

                        <Link
                          key={task.id}
                          to="/tasks"
                          onClick={clearSearch}
                          className="block px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-slate-700"
                        >

                          <p className="font-medium text-sm">
                            {task.title}
                          </p>

                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {task.completed
                              ? "Completed"
                              : "Pending"}{" "}
                            •{" "}
                            {task.priority}
                          </p>

                        </Link>

                      )
                    )}

                  </div>

                )}

                {/* Notes */}

                {noteResults.length > 0 && (

                  <div className="p-3 border-t border-gray-200 dark:border-slate-700">

                    <p className="text-xs font-semibold text-gray-400 uppercase mb-2">
                      Notes
                    </p>

                    {noteResults.map(
                      (note) => (

                        <Link
                          key={note.id}
                          to="/notes"
                          onClick={clearSearch}
                          className="block px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-slate-700"
                        >

                          <p className="font-medium text-sm">
                            {note.title}
                          </p>

                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {note.category}
                          </p>

                        </Link>

                      )
                    )}

                  </div>

                )}

              </>

            )}

          </div>
        )}

      </div>

      {/* Right Side */}

      <div className="flex shrink-0 items-center gap-3 md:gap-5 ml-auto">

        {/* Notifications */}

        <div className="relative">

          <button
            onClick={() =>
              setShowNotifications(
                (prev) => !prev
              )
            }
            className="relative text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
          >

            <FiBell size={20} />

            {unreadCount > 0 && (

              <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">

                {unreadCount > 9
                  ? "9+"
                  : unreadCount}

              </span>

            )}

          </button>

          {showNotifications && (

            <NotificationPanel
              onClose={() =>
                setShowNotifications(false)
              }
            />

          )}

        </div>

        {/* User */}

        <div className="flex items-center gap-2">

          <div className="w-9 h-9 bg-blue-600 text-white rounded-full flex items-center justify-center">

            <FiUser size={18} />

          </div>

          <span className="font-medium hidden sm:block">
            Aashish
          </span>

        </div>

      </div>

    </header>
  );
};

export default Navbar;

