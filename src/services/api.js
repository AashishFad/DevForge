import axios from "axios";
const GITHUB_BASE_URL = "https://api.github.com";
/**
 * Fetches a GitHub user profile.
 * @param {string} username 
 * @returns {Promise<object>} Profile data
 */
export const fetchGithubProfile = async (username) => {
  const response = await axios.get(`${GITHUB_BASE_URL}/users/${username}`);
  return response.data;
};
/**
 * Fetches public repositories for a GitHub user.
 * @param {string} username 
 * @returns {Promise<Array>} List of repositories
 */
export const fetchGithubRepos = async (username) => {
  // Fetch up to 100 repositories, sorted by recently updated
  const response = await axios.get(`${GITHUB_BASE_URL}/users/${username}/repos`, {
    params: {
      per_page: 100,
      sort: "updated",
    },
  });
  return response.data;
};
/**
 * Fetches public events/activity for a GitHub user.
 * @param {string} username 
 * @returns {Promise<Array>} List of events
 */
export const fetchGithubEvents = async (username) => {
  const response = await axios.get(`${GITHUB_BASE_URL}/users/${username}/events`, {
    params: {
      per_page: 30,
    },
  });
  return response.data;
};
