import { NavLink } from "react-router-dom";

import {
  FiUser,
  FiX,
} from "react-icons/fi";

import navigation from "../constants/navigation";

const Sidebar = ({
  isOpen,
  onClose,
}) => {
  return (
    <>
      {/* Mobile Overlay */}

      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      {/* Sidebar */}

      <aside
        className={`
          fixed
          md:static
          inset-y-0
          left-0
          z-50
          w-64
          h-screen
          bg-slate-900
          dark:bg-slate-950
          text-white
          flex
          flex-col
          transform
          transition-transform
          duration-300
          md:translate-x-0
          ${
            isOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >

        {/* Logo */}

        <div className="h-16 px-6 text-2xl font-bold border-b border-slate-700 dark:border-slate-800 flex items-center justify-between shrink-0">

          <span>
            DevForge
          </span>

          {/* Close Button */}

          <button
            onClick={onClose}
            className="md:hidden text-slate-300 hover:text-white"
          >
            <FiX size={22} />
          </button>

        </div>

        {/* Navigation */}

        <nav className="flex-1 p-4 overflow-y-auto">

          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-slate-300 hover:bg-slate-800 dark:hover:bg-slate-900"
                  }`
                }
              >
                <Icon size={20} />

                {item.name}
              </NavLink>
            );
          })}

        </nav>

        {/* User */}

        <div className="mt-4 border-t border-slate-700 dark:border-slate-800 p-4 flex items-center gap-3">

          <FiUser size={22} />

          <span>
            Aashish
          </span>

        </div>

      </aside>
    </>
  );
};

export default Sidebar;