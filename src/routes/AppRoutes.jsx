import {
  Routes,
  Route,
} from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import Projects from "../pages/Projects";
import Tasks from "../pages/Tasks";
import Notes from "../pages/Notes";
import Settings from "../pages/Settings";

const AppRoutes = () => {
  return (
    <Routes>

      <Route
        path="/"
        element={<Dashboard />}
      />

      <Route
        path="/projects"
        element={<Projects />}
      />

      <Route
        path="/tasks"
        element={<Tasks />}
      />

      <Route
        path="/notes"
        element={<Notes />}
      />

      <Route
        path="/settings"
        element={<Settings />}
      />

    </Routes>
  );
};

export default AppRoutes;