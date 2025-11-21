import axios, {
  AxiosError,
  AxiosInstance,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import {HTTP_STATUS} from "src/constants/httpStatus";
import {logger} from "src/utils/logger";

// Create axios instance with base configuration
const axiosInstance = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api`,
  timeout: 30000,
  headers: {"Content-Type": "application/json"},
});
// Create separate axios instance for artists API (without /api in baseURL)
const axiosArtistsInstance = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}`,
  timeout: 30000,
  headers: {"Content-Type": "application/json"},
});

// Use AxiosInstance type for the parameter
const setupInterceptors = (instance: AxiosInstance) => {
  // Interceptor for adding auth token to requests
  instance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const token = sessionStorage.getItem("adminToken");
      if (token && config.headers) {
        // Ensure headers is an indexable object
        (config.headers as Record<string, string>).Authorization = `Bearer ${token}`;
      }

      logger.apiRequest(
        (config.method || "get").toString().toUpperCase(),
        config.url || "",
        config.data,
      );

      return config;
    },
    (error: unknown) => {
      logger.error("Fehler beim Erstellen der Anfrage", error);

      return Promise.reject(error);
    },
  );

  // Interceptor for handling responses and errors
  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      logger.apiResponse(
        (response.config.method || "get").toString().toUpperCase(),
        response.config.url || "",
        response.status,
        response.data,
      );

      return response;
    },
    (error: AxiosError | unknown) => {
      // Normalize to AxiosError when possible
      const axiosErr = error as AxiosError | undefined;
      const method =
        (axiosErr?.config?.method as string | undefined)?.toUpperCase() || "UNKNOWN";
      const url = axiosErr?.config?.url || "unknown";

      logger.apiError(method, url, {
        status: axiosErr?.response?.status,
        data: axiosErr?.response?.data,
        message: axiosErr?.message ?? String(error),
      });

      if (axiosErr?.response && axiosErr.response.status === HTTP_STATUS.UNAUTHORIZED) {
        const requestUrl = axiosErr.config?.url || "";
        if (
          !requestUrl.includes("/auth/app-data") &&
          !requestUrl.includes("/auth/register")
        ) {
          logger.warn("Token ist ungültig oder abgelaufen. Weiterleitung zur Anmeldeseite...");
          sessionStorage.removeItem("adminToken");
          sessionStorage.removeItem("adminInfo");
          window.location.href = "/app-data";
        }
      }

      return Promise.reject(error);
    },
  );
};

// Setup interceptors for both instances
setupInterceptors(axiosInstance);
setupInterceptors(axiosArtistsInstance);

export {axiosInstance, axiosArtistsInstance};

// Import axios from "axios";
// import {HTTP_STATUS} from "src/constants/httpStatus";
// import {logger} from "src/utils/logger";

// // Create axios instance with base configuration
// const axiosInstance = axios.create({
//   baseURL: `${import.meta.env.VITE_API_URL}/api`,
//   timeout: 30000,
//   headers: {"Content-Type": "application/json"},
// });
// // Create separate axios instance for artists API (without /api in baseURL)
// const axiosArtistsInstance = axios.create({
//   baseURL: `${import.meta.env.VITE_API_URL}`,
//   timeout: 30000,
//   headers: {"Content-Type": "application/json"},
// });

// // Helper function to setup interceptors for any axios instance
// const setupInterceptors = (instance: AxiosInstance) => {
//   // Interceptor for adding auth token to requests
//   instance.interceptors.request.use(
//     (config) => {
//       const token = sessionStorage.getItem("adminToken");
//       if (token && config.headers) {
//         config.headers.Authorization = `Bearer ${token}`;
//       }
//       // Logging the request
//       logger.apiRequest(
//         config.method?.toUpperCase() || "GET",
//         config.url || "",
//         config.data,
//       );

//       return config;
//     },
//     (error) => {
//       logger.error("Fehler beim Erstellen der Anfrage", error);

//       return Promise.reject(error);
//     },
//   );

//   // Interceptor for handling responses and errors
//   instance.interceptors.response.use(
//     (response) => {
//       logger.apiResponse(
//         response.config.method?.toUpperCase() || "GET",
//         response.config.url || "",
//         response.status,
//         response.data,
//       );

//       return response;
//     },
//     (error) => {
//       // Logging error for debugging
//       const method = error.config?.method?.toUpperCase() || "UNKNOWN";
//       const url = error.config?.url || "unknown";
//       logger.apiError(method, url, {
//         status: error.response?.status,
//         data: error.response?.data,
//         message: error.message,
//       });
//       // If token is invalid or expired, log out the admin
//       if (error.response && error.response.status === HTTP_STATUS.UNAUTHORIZED) {
//         // Check to avoid redirect loop on auth routes
//         const requestUrl = error.config?.url || "";
//         if (
//           !requestUrl.includes("/auth/app-data") &&
//           !requestUrl.includes("/auth/register")
//         ) {
//           logger.warn("Token ist ungültig oder abgelaufen. Weiterleitung zur Anmeldeseite...");
//           sessionStorage.removeItem("adminToken");
//           sessionStorage.removeItem("adminInfo");
//           window.location.href = "/app-data";
//         }
//       }

//       return Promise.reject(error);
//     },
//   );
// };

// // Setup interceptors for both instances
// setupInterceptors(axiosInstance);
// setupInterceptors(axiosArtistsInstance);

// export {axiosInstance, axiosArtistsInstance};

// // Interceptor for adding auth token to requests
// axiosInstance.interceptors.request.use(
//   (config) => {
//     const token = sessionStorage.getItem("adminToken");
//     if (token && config.headers) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }

//     // Logging the request
//     logger.apiRequest(
//       config.method?.toUpperCase() || "GET",
//       config.url || "",
//       config.data,
//     );

//     return config;
//   },
//   (error) => {
//     logger.error("Fehler beim Erstellen der Anfrage", error);

//     return Promise.reject(error);
//   },
// );

// // Interceptor for handling responses and errors
// axiosInstance.interceptors.response.use(
//   (response) => {

//     logger.apiResponse(
//       response.config.method?.toUpperCase() || "GET",
//       response.config.url || "",
//       response.status,
//       response.data,
//     );

//     return response;
//   },
//   (error) => {
//     // Logging error for debugging
//     const method = error.config?.method?.toUpperCase() || "UNKNOWN";
//     const url = error.config?.url || "unknown";

//     logger.apiError(method, url, {
//       status: error.response?.status,
//       data: error.response?.data,
//       message: error.message,
//     });

//     // If token is invalid or expired, log out the admin
//     if (error.response && error.response.status === HTTP_STATUS.UNAUTHORIZED) {
//       // Check to avoid redirect loop on auth routes
//       const requestUrl = error.config?.url || "";
//       if (
//         !requestUrl.includes("/auth/app-data") &&
//         !requestUrl.includes("/auth/register")
//       ) {
//         logger.warn("Token ist ungültig oder abgelaufen. Weiterleitung zur Anmeldeseite...");
//         sessionStorage.removeItem("adminToken");
//         sessionStorage.removeItem("adminInfo");
//         window.location.href = "/app-data";
//       }
//     }

//     return Promise.reject(error);
//   },
// );

// export {axiosInstance};
