import { useState, useMemo } from "react";
import {
  FiGithub,
  FiSearch,
  FiRefreshCw,
  FiLogOut,
  FiUsers,
  FiFolder,
  FiStar,
  FiGitBranch,
  FiAlertCircle,
  FiExternalLink,
  FiCalendar,
  FiClock,
  FiGlobe,
  FiMapPin,
  FiGitCommit,
  FiPlusCircle,
  FiGitPullRequest,
  FiLayers,
  FiActivity,
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { useGithub } from "../context/GithubContext";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
// Language color mapping for beautiful badges
const LANGUAGE_COLORS = {
  JavaScript: "bg-yellow-400 dark:bg-yellow-500",
  TypeScript: "bg-blue-500 dark:bg-blue-600",
  Python: "bg-emerald-500 dark:bg-emerald-600",
  HTML: "bg-orange-500 dark:bg-orange-600",
  CSS: "bg-purple-500 dark:bg-purple-600",
  Java: "bg-red-500 dark:bg-red-600",
  Go: "bg-cyan-500 dark:bg-cyan-600",
  Rust: "bg-amber-700 dark:bg-amber-800",
  PHP: "bg-indigo-400 dark:bg-indigo-500",
  Ruby: "bg-rose-600 dark:bg-rose-700",
  "C++": "bg-pink-500 dark:bg-pink-600",
  C: "bg-slate-500 dark:bg-slate-600",
  "C#": "bg-violet-500 dark:bg-violet-600",
  Swift: "bg-orange-600 dark:bg-orange-700",
  Kotlin: "bg-indigo-500 dark:bg-indigo-600",
  Shell: "bg-lime-600 dark:bg-lime-700",
};
const Github = () => {
  const {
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
  } = useGithub();
  const [usernameInput, setUsernameInput] = useState("");
  const [repoSearch, setRepoSearch] = useState("");
  const [repoSort, setRepoSort] = useState("Recently Updated");
  const [repoLanguageFilter, setRepoLanguageFilter] = useState("All Languages");
  // Handle username connect submit
  const handleConnect = async (e) => {
    e.preventDefault();
    if (usernameInput.trim()) {
      await connectUser(usernameInput.trim());
    }
  };
  // Calculate dynamic stats
  const stats = useMemo(() => {
    if (!repos || repos.length === 0) {
      return { totalStars: 0, totalForks: 0, totalIssues: 0, langArray: [], uniqueLangsCount: 0, primaryLang: "N/A" };
    }
    const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
    const totalForks = repos.reduce((sum, r) => sum + (r.forks_count || 0), 0);
    const totalIssues = repos.reduce((sum, r) => sum + (r.open_issues_count || 0), 0);
    // Language stats
    const reposWithLanguage = repos.filter((r) => r.language);
    const langMap = {};
    reposWithLanguage.forEach((r) => {
      langMap[r.language] = (langMap[r.language] || 0) + 1;
    });
    const uniqueLangsCount = Object.keys(langMap).length;
    
    const langArray = Object.keys(langMap)
      .map((lang) => ({
        name: lang,
        count: langMap[lang],
        percentage: Math.round((langMap[lang] / reposWithLanguage.length) * 100),
      }))
      .sort((a, b) => b.count - a.count);
    const primaryLang = langArray.length > 0 ? langArray[0].name : "N/A";
    return {
      totalStars,
      totalForks,
      totalIssues,
      langArray,
      uniqueLangsCount,
      primaryLang,
    };
  }, [repos]);
  // List of all unique languages present in repos for filter dropdown
  const languagesList = useMemo(() => {
    const langs = new Set();
    repos.forEach((r) => {
      if (r.language) langs.add(r.language);
    });
    return ["All Languages", ...Array.from(langs).sort()];
  }, [repos]);
  // Filter and Sort Repositories
  const filteredAndSortedRepos = useMemo(() => {
    let result = [...repos];
    // Search filter
    if (repoSearch.trim()) {
      const q = repoSearch.toLowerCase();
      result = result.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          (r.description && r.description.toLowerCase().includes(q))
      );
    }
    // Language filter
    if (repoLanguageFilter !== "All Languages") {
      result = result.filter((r) => r.language === repoLanguageFilter);
    }
    // Sorting
    if (repoSort === "Recently Updated") {
      result.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
    } else if (repoSort === "Stars (High to Low)") {
      result.sort((a, b) => b.stargazers_count - a.stargazers_count);
    } else if (repoSort === "Name (A-Z)") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }
    return result;
  }, [repos, repoSearch, repoLanguageFilter, repoSort]);
  // Format activity events beautifully
  const formattedEvents = useMemo(() => {
    if (!events || events.length === 0) return [];
    
    return events
      .map((event) => {
        let title = "";
        let details = "";
        let icon = FiActivity;
        let color = "blue";
        switch (event.type) {
          case "PushEvent":
            title = `Pushed commits to ${event.repo.name}`;
            details = event.payload?.commits?.[0]?.message || `${event.payload?.size || 1} commit(s)`;
            icon = FiGitCommit;
            color = "green";
            break;
          case "CreateEvent":
            title = `Created ${event.payload?.ref_type || "repository"} in ${event.repo.name}`;
            details = event.payload?.description || `Created ref ${event.payload?.ref || ""}`;
            icon = FiPlusCircle;
            color = "blue";
            break;
          case "PullRequestEvent":
            title = `${event.payload?.action?.charAt(0).toUpperCase() + event.payload?.action?.slice(1)} pull request #${event.payload?.number} in ${event.repo.name}`;
            details = event.payload?.pull_request?.title || "";
            icon = FiGitPullRequest;
            color = "purple";
            break;
          case "IssuesEvent":
            title = `${event.payload?.action?.charAt(0).toUpperCase() + event.payload?.action?.slice(1)} issue #${event.payload?.issue?.number} in ${event.repo.name}`;
            details = event.payload?.issue?.title || "";
            icon = FiAlertCircle;
            color = "red";
            break;
          case "WatchEvent":
            title = `Starred repository ${event.repo.name}`;
            details = "Added to starred projects";
            icon = FiStar;
            color = "yellow";
            break;
          default:
            title = `${event.type.replace("Event", "")} in ${event.repo.name}`;
            details = "";
            icon = FiActivity;
            color = "slate";
        }
        return {
          id: event.id,
          title,
          details,
          date: new Date(event.created_at).toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }),
          icon,
          color,
        };
      })
      .slice(0, 10);
  }, [events]);
  return (
    <div className="max-w-7xl mx-auto pb-12">
      {/* HEADER PAGE TITLE */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <FiGithub className="text-gray-800 dark:text-gray-200" />
            GitHub Integration
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Link and analyze your GitHub repositories, statistics, and activity.
          </p>
        </div>
      </div>
      <AnimatePresence mode="wait">
        {/* EMPTY STATE: USERNAME INPUT */}
        {!username && (
          <motion.div
            key="connect"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-md mx-auto mt-12 bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 sm:p-8 border border-gray-100 dark:border-slate-700 text-center transition-colors"
          >
            <div className="w-16 h-16 mx-auto mb-6 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center text-slate-800 dark:text-slate-200">
              <FiGithub size={36} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Connect GitHub Account
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm">
              Enter your public GitHub username to import profiles, inspect stars, calculate languages, and show activity metrics.
            </p>
            <form onSubmit={handleConnect} className="space-y-4">
              <div className="text-left">
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                  GitHub Username
                </label>
                <Input
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  placeholder="e.g. torvalds"
                  disabled={loading}
                />
              </div>
              {error && (
                <div className="p-3 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-sm rounded-lg flex items-center gap-2 text-left">
                  <FiAlertCircle className="shrink-0" />
                  <span>{error}</span>
                </div>
              )}
              <Button
                type="submit"
                variant="primary"
                className="w-full justify-center flex items-center gap-2"
                onClick={handleConnect}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <FiRefreshCw className="animate-spin" />
                    Fetching Profile...
                  </>
                ) : (
                  "Connect Profile"
                )}
              </Button>
            </form>
          </motion.div>
        )}
        {/* LOADING STATE FOR AN ALREADY CONNECTED PROFILE */}
        {username && loading && !profileData && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8 animate-pulse"
          >
            {/* Header Skeleton */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 h-40 flex items-center gap-6">
              <div className="w-20 h-20 bg-gray-200 dark:bg-slate-700 rounded-full"></div>
              <div className="space-y-3 flex-1">
                <div className="h-6 bg-gray-200 dark:bg-slate-700 w-1/4 rounded"></div>
                <div className="h-4 bg-gray-200 dark:bg-slate-700 w-1/3 rounded"></div>
                <div className="h-4 bg-gray-200 dark:bg-slate-700 w-1/2 rounded"></div>
              </div>
            </div>
            {/* Stats Grid Skeleton */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white dark:bg-slate-800 rounded-xl p-4 h-24"></div>
              ))}
            </div>
          </motion.div>
        )}
        {/* CONNECTED VIEW */}
        {username && profileData && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            {/* CACHED DATA ALERT */}
            {isCached && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-amber-50 border-l-4 border-amber-500 text-amber-800 p-4 rounded-xl dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-600 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm transition-all"
              >
                <div className="flex items-center gap-3">
                  <FiAlertCircle size={20} className="shrink-0 text-amber-500" />
                  <p className="text-sm">
                    Showing cached data from <strong>{cacheTime}</strong>. The latest API fetch failed (limit exceeded or offline).
                  </p>
                </div>
                <button
                  onClick={() => refreshData()}
                  disabled={loading}
                  className="text-sm font-semibold underline hover:no-underline flex items-center gap-1.5 shrink-0 self-start sm:self-center"
                >
                  <FiRefreshCw className={loading ? "animate-spin" : ""} />
                  Retry Fetch
                </button>
              </motion.div>
            )}
            {/* ERROR NOTIFICATION BANNER */}
            {!isCached && error && (
              <div className="bg-red-50 border-l-4 border-red-500 text-red-800 p-4 rounded-xl dark:bg-red-950/20 dark:text-red-400 dark:border-red-600 flex items-center gap-3">
                <FiAlertCircle size={20} className="shrink-0 text-red-500" />
                <p className="text-sm">{error}</p>
              </div>
            )}
            {/* PROFILE HEADER CARD */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6 border border-gray-100 dark:border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-colors">
              <div className="flex flex-col sm:flex-row items-center sm:items-start md:items-center gap-5 text-center sm:text-left">
                <img
                  src={profileData.avatar_url}
                  alt={profileData.name || profileData.login}
                  className="w-24 h-24 rounded-full border-4 border-slate-100 dark:border-slate-700 shadow-md shrink-0 object-cover"
                />
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {profileData.name || profileData.login}
                    </h2>
                    <a
                      href={profileData.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition"
                      title="Open Profile on GitHub"
                    >
                      <FiExternalLink size={18} />
                    </a>
                  </div>
                  <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm">
                    @{profileData.login}
                  </p>
                  {profileData.bio && (
                    <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm max-w-xl">
                      {profileData.bio}
                    </p>
                  )}
                  <div className="flex flex-wrap justify-center sm:justify-start gap-x-4 gap-y-2 mt-3 text-xs text-gray-500 dark:text-gray-400">
                    {profileData.location && (
                      <span className="flex items-center gap-1.5">
                        <FiMapPin /> {profileData.location}
                      </span>
                    )}
                    {profileData.blog && (
                      <a
                        href={profileData.blog.startsWith("http") ? profileData.blog : `https://${profileData.blog}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 hover:text-blue-600 dark:hover:text-blue-400 transition"
                      >
                        <FiGlobe /> {profileData.blog}
                      </a>
                    )}
                  </div>
                </div>
              </div>
              {/* Action Buttons */}
              <div className="flex sm:flex-row md:flex-col lg:flex-row gap-3 self-center md:self-end shrink-0 w-full sm:w-auto">
                <Button
                  variant="secondary"
                  className="flex-1 sm:flex-initial flex items-center justify-center gap-2 text-sm"
                  onClick={() => refreshData()}
                  disabled={loading}
                >
                  <FiRefreshCw className={loading ? "animate-spin" : ""} />
                  {loading ? "Refreshing..." : "Refresh"}
                </Button>
                <Button
                  variant="danger"
                  className="flex-1 sm:flex-initial flex items-center justify-center gap-2 text-sm"
                  onClick={disconnectUser}
                >
                  <FiLogOut />
                  Disconnect
                </Button>
              </div>
            </div>
            {/* STATISTICS CARDS */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow border border-gray-100 dark:border-slate-700 transition-colors">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Followers</span>
                  <FiUsers className="text-blue-500" size={16} />
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {profileData.followers.toLocaleString()}
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow border border-gray-100 dark:border-slate-700 transition-colors">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Following</span>
                  <FiUsers className="text-indigo-500" size={16} />
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {profileData.following.toLocaleString()}
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow border border-gray-100 dark:border-slate-700 transition-colors">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Public Repos</span>
                  <FiFolder className="text-emerald-500" size={16} />
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {profileData.public_repos.toLocaleString()}
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow border border-gray-100 dark:border-slate-700 transition-colors">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Stars Received</span>
                  <FiStar className="text-yellow-500" size={16} />
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stats.totalStars.toLocaleString()}
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow border border-gray-100 dark:border-slate-700 transition-colors">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Forks Accrued</span>
                  <FiGitBranch className="text-purple-500" size={16} />
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stats.totalForks.toLocaleString()}
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow border border-gray-100 dark:border-slate-700 transition-colors">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Languages</span>
                  <FiLayers className="text-cyan-500" size={16} />
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stats.uniqueLangsCount}
                </div>
              </div>
            </div>
            {/* DUAL COLUMN SECTION (LANGUAGE BREAKDOWN AND RECENT ACTIVITY) */}
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Language Breakdown */}
              <div className="lg:col-span-1 bg-white dark:bg-slate-800 p-6 rounded-xl shadow border border-gray-100 dark:border-slate-700 transition-colors flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 flex items-center gap-2">
                    <FiLayers /> Language Breakdown
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-5">
                    Distribution based on your public repositories.
                  </p>
                  {stats.langArray.length === 0 ? (
                    <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-6">
                      No language data available.
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {/* Visual Stacked Progress Bar */}
                      <div className="w-full h-4 bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden flex">
                        {stats.langArray.map((lang, idx) => {
                          const customColors = [
                            "bg-blue-500",
                            "bg-yellow-400",
                            "bg-emerald-500",
                            "bg-red-500",
                            "bg-purple-500",
                            "bg-orange-500",
                            "bg-cyan-500",
                            "bg-pink-500",
                          ];
                          const colorClass = LANGUAGE_COLORS[lang.name] || customColors[idx % customColors.length] || "bg-slate-400";
                          return (
                            <div
                              key={lang.name}
                              className={`h-full ${colorClass} transition-all`}
                              style={{ width: `${lang.percentage}%` }}
                              title={`${lang.name}: ${lang.percentage}% (${lang.count} repos)`}
                            />
                          );
                        })}
                      </div>
                      {/* Language Legend Details */}
                      <div className="grid grid-cols-2 gap-2 mt-4 max-h-56 overflow-y-auto pr-1">
                        {stats.langArray.map((lang, idx) => {
                          const customColors = [
                            "bg-blue-500",
                            "bg-yellow-400",
                            "bg-emerald-500",
                            "bg-red-500",
                            "bg-purple-500",
                            "bg-orange-500",
                            "bg-cyan-500",
                            "bg-pink-500",
                          ];
                          const dotColor = LANGUAGE_COLORS[lang.name] || customColors[idx % customColors.length] || "bg-slate-400";
                          return (
                            <div key={lang.name} className="flex items-center gap-2 text-xs">
                              <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${dotColor}`} />
                              <span className="font-semibold text-gray-800 dark:text-gray-200 truncate" title={lang.name}>
                                {lang.name}
                              </span>
                              <span className="text-gray-400 font-normal shrink-0">
                                {lang.percentage}%
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-slate-700 text-center">
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    Primary focus: <strong className="text-gray-700 dark:text-gray-300">{stats.primaryLang}</strong>
                  </span>
                </div>
              </div>
              {/* Recent Activity or Fallback */}
              <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-xl shadow border border-gray-100 dark:border-slate-700 transition-colors">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 flex items-center gap-2">
                  <FiActivity /> Recent Activity
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-5">
                  Latest events fetched from GitHub's activity streams.
                </p>
                {formattedEvents.length === 0 ? (
                  /* Fallback display using recently updated repositories */
                  <div>
                    <div className="p-3 bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-700 rounded-lg mb-4">
                      <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <FiAlertCircle /> Public activity stream unavailable. Showing recently updated repositories instead.
                      </p>
                    </div>
                    <div className="space-y-4">
                      {repos.slice(0, 5).map((repo) => (
                        <div
                          key={repo.id}
                          className="flex items-center justify-between gap-4 p-3 hover:bg-slate-50 dark:hover:bg-slate-700/30 rounded-lg transition"
                        >
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
                              <FiFolder />
                            </div>
                            <div className="min-w-0">
                              <h4 className="font-semibold text-sm text-gray-800 dark:text-gray-200 truncate">
                                {repo.name}
                              </h4>
                              <p className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-sm">
                                {repo.description || "No description provided."}
                              </p>
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="text-xs text-gray-400">
                              Updated {new Date(repo.updated_at).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                    {formattedEvents.map((event) => {
                      const Icon = event.icon;
                      const colors = {
                        green: "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400",
                        blue: "bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400",
                        purple: "bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400",
                        red: "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400",
                        yellow: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400",
                        slate: "bg-slate-100 text-slate-700 dark:bg-slate-900/20 dark:text-slate-400",
                      };
                      return (
                        <div key={event.id} className="flex gap-4 items-start py-1">
                          <div className={`p-2.5 rounded-lg shrink-0 ${colors[event.color]}`}>
                            <Icon size={16} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200 break-words leading-tight">
                              {event.title}
                            </h4>
                            {event.details && (
                              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate">
                                {event.details}
                              </p>
                            )}
                            <span className="text-[10px] text-gray-400 mt-1 block">
                              {event.date}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
            {/* REPOSITORIES GRID & SEARCH/SORT/FILTER BLOCK */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow border border-gray-100 dark:border-slate-700 transition-colors">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 border-b border-gray-100 dark:border-slate-700 pb-5">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <FiFolder /> Public Repositories
                  <span className="text-xs font-normal text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-full">
                    {filteredAndSortedRepos.length}
                  </span>
                </h3>
                {/* Filter and Sort Inputs */}
                <div className="flex flex-col sm:flex-row flex-wrap items-center gap-3 min-w-0 lg:max-w-3xl lg:flex-1 justify-end">
                  {/* Search */}
                  <div className="relative w-full sm:max-w-xs flex items-center">
                    <FiSearch className="absolute left-3 text-gray-400 dark:text-gray-500" size={16} />
                    <input
                      type="text"
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg py-2 pl-9 pr-4 text-sm text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500 transition"
                      placeholder="Search repos..."
                      value={repoSearch}
                      onChange={(e) => setRepoSearch(e.target.value)}
                    />
                  </div>
                  {/* Filter by Language */}
                  <div className="w-full sm:w-auto shrink-0 select-wrapper">
                    <Select
                      value={repoLanguageFilter}
                      onChange={(e) => setRepoLanguageFilter(e.target.value)}
                      options={languagesList}
                    />
                  </div>
                  {/* Sort order */}
                  <div className="w-full sm:w-auto shrink-0 select-wrapper">
                    <Select
                      value={repoSort}
                      onChange={(e) => setRepoSort(e.target.value)}
                      options={["Recently Updated", "Stars (High to Low)", "Name (A-Z)"]}
                    />
                  </div>
                </div>
              </div>
              {/* Repository Cards Grid */}
              {filteredAndSortedRepos.length === 0 ? (
                <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                  <p className="text-sm">No repositories found matching your selection.</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredAndSortedRepos.map((repo) => (
                    <motion.div
                      layout
                      key={repo.id}
                      className="flex flex-col justify-between border border-gray-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/30 p-5 rounded-xl hover:shadow-md hover:border-slate-200 dark:hover:border-slate-600 transition duration-200"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition break-all">
                            <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
                              {repo.name}
                            </a>
                          </h4>
                          <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded border border-gray-200 dark:border-slate-700 whitespace-nowrap">
                            {repo.private ? "Private" : "Public"}
                          </span>
                        </div>
                        {repo.description ? (
                          <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-3 break-words">
                            {repo.description}
                          </p>
                        ) : (
                          <p className="text-xs text-gray-400 dark:text-gray-500 italic">
                            No description provided.
                          </p>
                        )}
                      </div>
                      <div className="mt-5 space-y-4 pt-3 border-t border-gray-100 dark:border-slate-800">
                        {/* Primary details: language + stats */}
                        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                          <div className="flex items-center gap-3">
                            {repo.language && (
                              <span className="flex items-center gap-1.5">
                                <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${LANGUAGE_COLORS[repo.language] || "bg-slate-400"}`} />
                                {repo.language}
                              </span>
                            )}
                            <span className="flex items-center gap-1" title="Stars">
                              <FiStar className="text-yellow-500" />
                              {repo.stargazers_count}
                            </span>
                            <span className="flex items-center gap-1" title="Forks">
                              <FiGitBranch className="text-blue-500" />
                              {repo.forks_count}
                            </span>
                          </div>
                          {repo.open_issues_count > 0 && (
                            <span className="text-red-500 font-semibold text-[10px] bg-red-50 dark:bg-red-950/20 px-1.5 py-0.5 rounded flex items-center gap-1">
                              <FiAlertCircle size={10} />
                              {repo.open_issues_count} issues
                            </span>
                          )}
                        </div>
                        {/* Dates + Open Link */}
                        <div className="flex items-center justify-between text-[10px] text-gray-400">
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-1">
                              <FiCalendar /> Created: {new Date(repo.created_at).toLocaleDateString()}
                            </div>
                            <div className="flex items-center gap-1">
                              <FiClock /> Updated: {new Date(repo.updated_at).toLocaleDateString()}
                            </div>
                          </div>
                          <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-blue-600 dark:text-blue-400 hover:text-blue-700 transition shrink-0"
                            title="Open Repository on GitHub"
                          >
                            <FiExternalLink size={16} />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default Github;