import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";

const App = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-slate-950 transition-colors">

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0">

        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />

        <main className="p-6 text-gray-900 dark:text-white">

          <AppRoutes />

        </main>

      </div>

    </div>
  );
};

export default App;