import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import { useApp } from "../context/AppContext";

const Analytics = () => {
  const {
    projects,
    tasks,
    notes,
  } = useApp();

  const completedTasks =
    tasks.filter(
      (task) => task.completed
    ).length;

  const pendingTasks =
    tasks.length - completedTasks;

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

  const planningProjects =
    projects.filter(
      (project) =>
        project.status === "Planning"
    ).length;

  const projectData = [
    {
      name: "Projects",
      Completed: completedProjects,
      "In Progress":
        inProgressProjects,
      Planning: planningProjects,
    },
  ];

  const taskData = [
    {
      name: "Tasks",
      Completed: completedTasks,
      Pending: pendingTasks,
    },
  ];

  const taskPieData = [
    {
      name: "Completed",
      value: completedTasks,
    },
    {
      name: "Pending",
      value: pendingTasks,
    },
  ];

  const noteCategoryData = Object.entries(
    notes.reduce((acc, note) => {
      acc[note.category] =
        (acc[note.category] || 0) + 1;

      return acc;
    }, {})
  ).map(
    ([name, value]) => ({
      name,
      value,
    })
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Analytics
        </h1>

        <p className="text-gray-500 mt-2">
          Track your DevForge productivity
          and project progress.
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow p-5">
          <p className="text-gray-500">
            Total Projects
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {projects.length}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-5">
          <p className="text-gray-500">
            Total Tasks
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {tasks.length}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-5">
          <p className="text-gray-500">
            Completed Tasks
          </p>

          <h2 className="text-3xl font-bold text-green-600 mt-2">
            {completedTasks}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-5">
          <p className="text-gray-500">
            Total Notes
          </p>

          <h2 className="text-3xl font-bold text-blue-600 mt-2">
            {notes.length}
          </h2>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-6">
            Project Status
          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <BarChart
              data={projectData}
            >
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />

              <Bar
                dataKey="Completed"
                fill="#16a34a"
              />

              <Bar
                dataKey="In Progress"
                fill="#2563eb"
              />

              <Bar
                dataKey="Planning"
                fill="#f97316"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-6">
            Task Status
          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <BarChart
              data={taskData}
            >
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />

              <Bar
                dataKey="Completed"
                fill="#16a34a"
              />

              <Bar
                dataKey="Pending"
                fill="#f97316"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-6">
            Task Completion
          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <PieChart>
              <Pie
                data={taskPieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                <Cell fill="#16a34a" />
                <Cell fill="#f97316" />
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-6">
            Notes by Category
          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <PieChart>
              <Pie
                data={noteCategoryData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {noteCategoryData.map(
                  (_, index) => (
                    <Cell
                      key={index}
                      fill={
                        [
                          "#2563eb",
                          "#16a34a",
                          "#f97316",
                          "#9333ea",
                          "#dc2626",
                        ][
                          index % 5
                        ]
                      }
                    />
                  )
                )}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Analytics;