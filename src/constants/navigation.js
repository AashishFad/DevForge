import {
  FiHome,
  FiFolder,
  FiCheckSquare,
  FiFileText,
  FiSettings,
  FiGithub,
} from "react-icons/fi";
const navigation = [
  {
    name: "Dashboard",
    path: "/",
    icon: FiHome,
  },
  {
    name: "Projects",
    path: "/projects",
    icon: FiFolder,
  },
  {
    name: "Tasks",
    path: "/tasks",
    icon: FiCheckSquare,
  },
  {
    name: "Notes",
    path: "/notes",
    icon: FiFileText,
  },
  {
    name: "GitHub",
    path: "/github",
    icon: FiGithub,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: FiSettings,
  },
];
export default navigation;