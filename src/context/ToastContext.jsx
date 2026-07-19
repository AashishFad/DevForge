import {
  createContext,
  useContext,
  useState,
} from "react";

import Toast from "../components/ui/Toast";

const ToastContext =
  createContext();

const ToastProvider = ({
  children,
}) => {
  const [toast, setToast] =
    useState(null);

  const showToast = (
    message,
    type = "success"
  ) => {
    setToast({
      message,
      type,
    });

    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  return (
    <ToastContext.Provider
      value={{ showToast }}
    >
      {children}

      <div className="fixed top-5 right-5 z-[100]">
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
          />
        )}
      </div>
    </ToastContext.Provider>
  );
};

const useToast = () =>
  useContext(ToastContext);

export {
  ToastProvider,
  useToast,
};