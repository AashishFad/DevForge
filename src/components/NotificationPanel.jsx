import {
FiCheck,
FiTrash2,
FiX,
FiCheckCircle,
FiInfo,
FiAlertTriangle,
} from "react-icons/fi";

import { useNotifications } from "../context/NotificationContext";

const getTimeAgo = (date) => {
const now = new Date();
const notificationDate = new Date(date);

const difference =
now - notificationDate;

const seconds = Math.floor(
difference / 1000
);

const minutes = Math.floor(
seconds / 60
);

const hours = Math.floor(
minutes / 60
);

const days = Math.floor(
hours / 24
);

if (seconds < 60) {
return "Just now";
}

if (minutes < 60) {
return `${minutes} minute${
      minutes > 1 ? "s" : ""
    } ago`;
}

if (hours < 24) {
return `${hours} hour${
      hours > 1 ? "s" : ""
    } ago`;
}

if (days === 1) {
return "Yesterday";
}

return `${days} days ago`;
};

const NotificationPanel = ({
onClose,
}) => {
const {
notifications,
markAsRead,
markAllAsRead,
removeNotification,
clearNotifications,
} = useNotifications();

const unreadCount =
notifications.filter(
(notification) =>
!notification.read
).length;

const getNotificationIcon = (
type
) => {
if (type === "success") {
return ( <FiCheckCircle
       size={20}
       className="text-green-600 dark:text-green-400"
     />
);
}

```
if (type === "warning") {
  return (
    <FiAlertTriangle
      size={20}
      className="text-yellow-600 dark:text-yellow-400"
    />
  );
}

return (
  <FiInfo
    size={20}
    className="text-blue-600 dark:text-blue-400"
  />
);
```

};

const getNotificationBackground = (
type
) => {
if (type === "success") {
return "bg-green-50 dark:bg-green-950/40";
}

```
if (type === "warning") {
  return "bg-yellow-50 dark:bg-yellow-950/40";
}

return "bg-blue-50 dark:bg-blue-950/40";
```

};

return ( <div className="absolute right-0 top-12 w-96 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-gray-200 dark:border-slate-700 z-50 overflow-hidden text-gray-900 dark:text-white">

```
  {/* Header */}

  <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-slate-700">

    <div>
      <h2 className="font-semibold">
        Notifications
      </h2>

      {unreadCount > 0 && (
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {unreadCount} unread
        </p>
      )}
    </div>

    <button
      onClick={onClose}
      className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition"
    >
      <FiX size={18} />
    </button>

  </div>

  {/* Actions */}

  {notifications.length > 0 && (
    <div className="flex justify-between px-4 py-2 border-b border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900">

      <button
        onClick={markAllAsRead}
        className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
      >
        Mark all as read
      </button>

      <button
        onClick={clearNotifications}
        className="text-xs text-red-600 dark:text-red-400 hover:underline"
      >
        Clear all
      </button>

    </div>
  )}

  {/* Notifications */}

  <div className="max-h-96 overflow-y-auto">

    {notifications.length === 0 ? (
      <div className="p-8 text-center">

        <p className="text-gray-500 dark:text-gray-400">
          No notifications yet.
        </p>

      </div>
    ) : (
      notifications.map(
        (notification) => (
          <div
            key={notification.id}
            className={`p-4 border-b border-gray-200 dark:border-slate-700 transition ${
              !notification.read
                ? getNotificationBackground(
                    notification.type
                  )
                : "bg-white dark:bg-slate-800"
            }`}
          >

            <div className="flex gap-3">

              {/* Icon */}

              <div className="mt-1">
                {getNotificationIcon(
                  notification.type
                )}
              </div>

              {/* Content */}

              <div className="flex-1">

                <div className="flex justify-between gap-2">

                  <h3 className="font-medium text-sm">
                    {notification.title}
                  </h3>

                  <span className="text-[10px] text-gray-400 dark:text-gray-500 whitespace-nowrap">
                    {getTimeAgo(
                      notification.createdAt
                    )}
                  </span>

                </div>

                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {notification.message}
                </p>

                {/* Actions */}

                <div className="flex gap-3 mt-3">

                  {!notification.read && (
                    <button
                      onClick={() =>
                        markAsRead(
                          notification.id
                        )
                      }
                      className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300"
                    >
                      <FiCheck
                        size={14}
                      />

                      Mark as read
                    </button>
                  )}

                  <button
                    onClick={() =>
                      removeNotification(
                        notification.id
                      )
                    }
                    className="flex items-center gap-1 text-xs text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300"
                  >
                    <FiTrash2
                      size={14}
                    />

                    Delete
                  </button>

                </div>

              </div>

            </div>

          </div>
        )
      )
    )}

  </div>

</div>


);
};

export default NotificationPanel;
