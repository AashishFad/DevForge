import { useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const MainLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] =
    useState(false);

  return (
    <div className="flex h-screen overflow-hidden">

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() =>
          setIsSidebarOpen(false)
        }
      />

      <div className="flex flex-col flex-1 min-w-0">

        <Navbar
          onMenuClick={() =>
            setIsSidebarOpen(true)
          }
        />

        <main className="flex-1 bg-slate-100 dark:bg-slate-950 p-4 sm:p-6 overflow-y-auto transition-colors">
          {children}
        </main>

      </div>

    </div>
  );
};

export default MainLayout;