import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const NotificationContext =
  createContext();

const STORAGE_KEY =
  "devforge_notifications";

export const NotificationProvider = ({
  children,
}) => {
  const [
    notifications,
    setNotifications,
  ] = useState(() => {
    const storedNotifications =
      localStorage.getItem(
        STORAGE_KEY
      );

    return storedNotifications
      ? JSON.parse(storedNotifications)
      : [];
  });

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(notifications)
    );
  }, [notifications]);

  const addNotification = ({
    title,
    message,
    type = "info",
  }) => {
    const newNotification = {
      id: Date.now(),
      title,
      message,
      type,
      read: false,
      createdAt:
        new Date().toISOString(),
    };

    setNotifications((prev) => [
      newNotification,
      ...prev,
    ]);
  };

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? {
              ...notification,
              read: true,
            }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const removeNotification = (id) => {
    setNotifications((prev) =>
      prev.filter(
        (notification) =>
          notification.id !== id
      )
    );
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        addNotification,
        markAsRead,
        markAllAsRead,
        removeNotification,
        clearNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  return useContext(
    NotificationContext
  );
};