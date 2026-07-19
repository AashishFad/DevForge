import { FiFolder } from "react-icons/fi";

const ProjectPreview = ({
project,
}) => {
return ( <div className="flex items-center gap-4 p-4 border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">

```
  <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center">

    <FiFolder size={20} />

  </div>

  <div className="flex-1">

    <h3 className="font-semibold text-gray-900 dark:text-white">
      {project.name}
    </h3>

    <p className="text-sm text-gray-500 dark:text-gray-400">
      {project.technology}
    </p>

  </div>

  <div className="text-right">

    <p className="text-sm font-medium text-gray-900 dark:text-white">
      {project.progress}%
    </p>

    <div className="w-20 h-2 bg-gray-200 dark:bg-slate-700 rounded-full mt-1">

      <div
        className="h-2 bg-blue-600 rounded-full"
        style={{
          width: `${project.progress}%`,
        }}
      />

    </div>

  </div>

</div>


);
};

export default ProjectPreview;
