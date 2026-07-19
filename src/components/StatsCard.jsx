const StatsCard = ({
title,
value,
icon,
color = "blue",
}) => {
return ( <div className="bg-white dark:bg-slate-800 rounded-xl shadow p-6 transition-colors">

```
  <div className="flex items-center justify-between">

    <div>

      <p className="text-sm text-gray-500 dark:text-gray-400">
        {title}
      </p>

      <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
        {value}
      </p>

    </div>

    <div
      className={`p-3 rounded-lg bg-${color}-100 text-${color}-600`}
    >
      {icon}
    </div>

  </div>

</div>

);
};

export default StatsCard;
