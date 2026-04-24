/**
 * API Utility Functions
 * Handles communication with backend
 */

import axios from "axios";

// Configure API base URL
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Sends data to the BFHL endpoint
 * @param {array} data - Array of node entries
 * @returns {promise} - API response
 */
export const callBFHLEndpoint = async (data) => {
  try {
    const response = await apiClient.post("/bfhl", { data });
    return response.data;
  } catch (error) {
    throw {
      message:
        error.response?.data?.error ||
        error.message ||
        "Failed to call API endpoint",
      status: error.response?.status || 500,
    };
  }
};

export default apiClient;
