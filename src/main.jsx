import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./index.css";

import { AppProvider } from "./context/AppContext";
import { ToastProvider } from "./context/ToastContext";
import { NotificationProvider } from "./context/NotificationContext";
import { ThemeProvider } from "./context/ThemeContext";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <BrowserRouter>

      <ThemeProvider>

        <AppProvider>

          <ToastProvider>

            <NotificationProvider>

              <App />

            </NotificationProvider>

          </ToastProvider>

        </AppProvider>

      </ThemeProvider>

    </BrowserRouter>
  </React.StrictMode>
);