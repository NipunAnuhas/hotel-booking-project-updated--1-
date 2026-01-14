// src/services/authService.js

// This is a placeholder to stop your app from crashing.
// You should replace this with your friend's real code later.

const authService = {
  login: async (credentials) => {
    console.log("Login not implemented yet", credentials);
    return { user: { name: "Test User" } };
  },
  register: async (userData) => {
    console.log("Register not implemented yet", userData);
  },
  logout: () => {
    console.log("Logged out");
  },
  getCurrentUser: () => {
    return null;
  }
};

export default authService;