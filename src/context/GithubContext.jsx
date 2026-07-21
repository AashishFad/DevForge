import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  fetchGithubProfile,
  fetchGithubRepos,
  fetchGithubEvents,
} from "../services/api";

import { useToast } from "./ToastContext";

import { useNotifications } from "./NotificationContext";

const GithubContext = createContext();
export const GithubProvider = ({ children }) => {
  const { showToast } = useToast();
  const { addNotification } = useNotifications();
  // Load initial values from localStorage
  const [username, setUsername] = useState(() => {
    return localStorage.getItem("VeyForge_github_username") || "";
  });
  const [profileData, setProfileData] = useState(() => {
    const cached = localStorage.getItem("VeyForge_github_profile");
    return cached ? JSON.parse(cached) : null;
  });
  const [repos, setRepos] = useState(() => {
    const cached = localStorage.getItem("VeyForge_github_repos");
    return cached ? JSON.parse(cached) : [];
  });
  const [events, setEvents] = useState(() => {
    const cached = localStorage.getItem("VeyForge_github_events");
    return cached ? JSON.parse(cached) : [];
  });
  const [cacheTime, setCacheTime] = useState(() => {
    return localStorage.getItem("VeyForge_github_cache_time") || null;

  });
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState(null);

  const [isCached, setIsCached] = useState(false);

  // Helper to parse errors into user-friendly strings

  const getErrorMessage = (err) => {
    if (err.response) {
      if (err.response.status === 404) {

        return "Username does not exist. Please check the spelling.";

      }
      if (err.response.status === 403) {
        const rateLimitRemaining = err.response.headers["x-ratelimit-remaining"];
        if (rateLimitRemaining === "0") {

          return "GitHub API rate limit exceeded. Please try again in an hour.";
        }

        return "Access forbidden or rate limit hit. Please try again later.";
      }
      return `GitHub API returned error ${err.response.status}: ${err.response.data.message || "Failed to fetch"}`;
    } else if (err.request) {

      return "Network error. Please check your internet connection.";
    } else {

      return err.message || "An unexpected error occurred.";
    }
  };
  const connectUser = async (newUsername) => {
    if (!newUsername.trim()) {
      showToast("Please enter a valid username.", "error");
      return false;

    }
    setLoading(true);
    setError(null);
    setIsCached(false);
    try {
      // Fetch profile and repos in parallel
      const [profileRes, reposRes] = await Promise.all([
        fetchGithubProfile(newUsername),
        fetchGithubRepos(newUsername),
      ]);

      // Try fetching events but don't fail the whole connection if only events fail
      let eventsRes = [];
      try {
        eventsRes = await fetchGithubEvents(newUsername);
      } catch (eventErr) {
        console.warn("Failed to fetch events, falling back to empty:", eventErr);
      }
      const timestamp = new Date().toLocaleString();
      // Update state
      setUsername(newUsername);

      setProfileData(profileRes);
      setRepos(reposRes);
      setEvents(eventsRes);
      setCacheTime(timestamp);
      setError(null);
      // Save to localStorage
      localStorage.setItem("VeyForge_github_username", newUsername);
      localStorage.setItem("VeyForge_github_profile", JSON.stringify(profileRes));
      localStorage.setItem("VeyForge_github_repos", JSON.stringify(reposRes));
      localStorage.setItem("VeyForge_github_events", JSON.stringify(eventsRes));
      localStorage.setItem("VeyForge_github_cache_time", timestamp);
      showToast(`Successfully connected to ${newUsername}!`, "success");
      addNotification({
        title: "GitHub Connected",
        message: `Linked GitHub account: @${newUsername}`,
        type: "success",
      });
      setLoading(false);
      return true;
    } catch (err) {
      const errMsg = getErrorMessage(err);
      setError(errMsg);
      showToast(errMsg, "error");

      setLoading(false);
      return false;
    }
  };
  const disconnectUser = () => {
    const prevUsername = username;
    
    // Clear state
    setUsername("");
    setProfileData(null);
    setRepos([]);
    setEvents([]);
    setCacheTime(null);
    setError(null);
    setIsCached(false);
    // Clear localStorage
    
    localStorage.removeItem("VeyForge_github_username");
    localStorage.removeItem("VeyForge_github_profile");
    localStorage.removeItem("VeyForge_github_repos");
    localStorage.removeItem("VeyForge_github_events");
    localStorage.removeItem("VeyForge_github_cache_time");
    showToast("GitHub profile disconnected.", "info");
    if (prevUsername) {
      addNotification({
        title: "GitHub Disconnected",
        message: `Unlinked GitHub account: @${prevUsername}`,
        type: "info",
      });
    }
  };
  const refreshData = async (silent = false) => {
    if (!username) return;
    if (!silent) {
      setLoading(true);
    }
    setError(null);
    try {
      const [profileRes, reposRes] = await Promise.all([
        fetchGithubProfile(username),
        fetchGithubRepos(username),
      ]);
      let eventsRes = [];
      try {
        eventsRes = await fetchGithubEvents(username);
      } catch (eventErr) {
        console.warn("Failed to fetch events during refresh:", eventErr);
        // Fallback to currently stored events if fetch fails
        eventsRes = events;
      }
      const timestamp = new Date().toLocaleString();
      // Update state
      setProfileData(profileRes);
      setRepos(reposRes);
      setEvents(eventsRes);
      setCacheTime(timestamp);
      setIsCached(false);
      setError(null);
      // Save to localStorage
      localStorage.setItem("VeyForge_github_profile", JSON.stringify(profileRes));
      localStorage.setItem("VeyForge_github_repos", JSON.stringify(reposRes));
      localStorage.setItem("VeyForge_github_events", JSON.stringify(eventsRes));
      localStorage.setItem("VeyForge_github_cache_time", timestamp);
      if (!silent) {
        showToast("GitHub data refreshed successfully!", "success");
      }
    } catch (err) {
      const errMsg = getErrorMessage(err);
      console.error("Refresh failed:", errMsg);
      
      // If we already have profileData, we fall back to cache and set isCached true
      if (profileData) {
        setIsCached(true);
        if (!silent) {
          showToast("Failed to refresh. Displaying cached data.", "info");
        }
      } else {
        setError(errMsg);
        if (!silent) {
          showToast(errMsg, "error");
        }
      }
    } finally {
      if (!silent) {
        setLoading(false);
      }
    }
  };
  // Perform background refresh on mount if user is connected
  useEffect(() => {
    if (username) {
      refreshData(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <GithubContext.Provider
      value={{
        username,
        profileData,
        repos,
        events,
        loading,
        error,
        isCached,
        cacheTime,
        connectUser,
        disconnectUser,
        refreshData,
      }}
    >
      {children}
    </GithubContext.Provider>
  );
};
export const useGithub = () => {
  const context = useContext(GithubContext);
  if (!context) {
    throw new Error("useGithub must be used within a GithubProvider");
  }
  return context;
};
