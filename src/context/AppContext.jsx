import {
  createContext,
  useContext,
  useState,
} from "react";

import dashboardStatsData from "../data/dashboardStats";
import projectsData from "../data/projects";
import tasksData from "../data/tasks";
import notesData from "../data/notes";

import useLocalStorage from "../hooks/useLocalStorage";

const AppContext = createContext();

const AppProvider = ({ children }) => {
  const [dashboardStats] =
    useState(dashboardStatsData);

  const [projects, setProjects] =
    useLocalStorage(
      "projects",
      projectsData
    );

  const [tasks, setTasks] =
    useLocalStorage(
      "tasks",
      tasksData
    );

  const [notes, setNotes] =
    useLocalStorage(
      "notes",
      notesData
    );

  // ------------------------------
  // Project CRUD
  // ------------------------------

  const addProject = (project) => {
    setProjects((prev) => [
      ...prev,
      project,
    ]);
  };

  const deleteProject = (id) => {
    setProjects((prev) =>
      prev.filter(
        (project) =>
          project.id !== id
      )
    );
  };

  const updateProject = (
    updatedProject
  ) => {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === updatedProject.id
          ? updatedProject
          : project
      )
    );
  };

  // ------------------------------
  // Task CRUD
  // ------------------------------

  const addTask = (task) => {
    setTasks((prev) => [
      ...prev,
      task,
    ]);
  };

  const deleteTask = (id) => {
    setTasks((prev) =>
      prev.filter(
        (task) =>
          task.id !== id
      )
    );
  };

  const updateTask = (
    updatedTask
  ) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === updatedTask.id
          ? updatedTask
          : task
      )
    );
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              completed:
                !task.completed,
            }
          : task
      )
    );
  };

  // ------------------------------
  // Notes CRUD
  // ------------------------------

  const addNote = (note) => {
    setNotes((prev) => [
      ...prev,
      note,
    ]);
  };

  const deleteNote = (id) => {
    setNotes((prev) =>
      prev.filter(
        (note) =>
          note.id !== id
      )
    );
  };

  const updateNote = (
    updatedNote
  ) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === updatedNote.id
          ? updatedNote
          : note
      )
    );
  };

  const togglePinNote = (id) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id
          ? {
              ...note,
              pinned: !note.pinned,
            }
          : note
      )
    );
  };

  const value = {
    dashboardStats,

    projects,
    tasks,
    notes,

    addProject,
    deleteProject,
    updateProject,

    addTask,
    deleteTask,
    updateTask,
    toggleTask,

    addNote,
    deleteNote,
    updateNote,
    togglePinNote,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

const useApp = () =>
  useContext(AppContext);

export {
  AppProvider,
  useApp,
};