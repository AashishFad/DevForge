import {
FiCheckCircle,
FiCircle,
} from "react-icons/fi";

const TaskPreview = ({
task,
}) => {
return ( <div className="flex items-center gap-4 p-4 border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">

```
  <div>

    {task.completed ? (

      <FiCheckCircle
        size={22}
        className="text-green-600"
      />

    ) : (

      <FiCircle
        size={22}
        className="text-gray-400 dark:text-gray-500"
      />

    )}

  </div>

  <div className="flex-1">

    <h3
      className={`font-semibold ${
        task.completed
          ? "line-through text-gray-400"
          : "text-gray-900 dark:text-white"
      }`}
    >
      {task.title}
    </h3>

    <p className="text-sm text-gray-500 dark:text-gray-400">
      {task.priority}
    </p>

  </div>

  <span
    className={`text-xs px-3 py-1 rounded-full ${
      task.completed
        ? "bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300"
        : "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300"
    }`}
  >
    {task.completed
      ? "Completed"
      : "Pending"}
  </span>

</div>


);
};

export default TaskPreview;
