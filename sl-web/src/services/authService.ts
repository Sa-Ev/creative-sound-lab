// Custom events for authentication actions
export const authEvents = {
  // Event entry
  login: new CustomEvent("admin-login"),

  // Event exit
  logout: new CustomEvent("admin-logout"),
};

// Sending login event
export const dispatchLoginEvent = (): void => {
  window.dispatchEvent(authEvents.login);
};

// Sending logout event
export const dispatchLogoutEvent = (): void => {
  // Очистка sessionStorage
  sessionStorage.removeItem("adminToken");
  sessionStorage.removeItem("adminInfo");
  window.dispatchEvent(authEvents.logout);
};

// Check authentication status
export const isAuthenticated = (): boolean => {
  return !!sessionStorage.getItem("adminToken");
};

interface AdminInfo {
  id: string;
  email: string;
  name: string;
}

// Get admin info
export const getAdminInfo = (): AdminInfo | null => {
  const adminInfo = sessionStorage.getItem("adminInfo");

  return adminInfo ? JSON.parse(adminInfo) : null;
};

// Get admin token
export const getAdminToken = (): string | null => {
  return sessionStorage.getItem("adminToken");
};

// Setup auto logout on browser close or token removal
export const setupAutoLogout = (): void => {
  // Eventlistener close browser
  window.addEventListener("beforeunload", () => {
    // eslint-disable-next-line no-console
    console.log("Browser is closing, logging out admin.");
  });
  const TokenTimeout = 30000;
  // Check token removal every 30 seconds
  setInterval(() => {
    if (!isAuthenticated()) {
      // If token is removed, dispatch logout event
      dispatchLogoutEvent();
    }
  }, TokenTimeout);
};
