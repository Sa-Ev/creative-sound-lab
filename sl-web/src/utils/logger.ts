/**
 * Logger utility for application Creative Sound Lab
 * Allows logging without violating ESLint rules
 */

type LogLevel = "info" | "warn" | "error" | "debug";

interface LoggerConfig {
  enabled: boolean;
  level: LogLevel;
  timestamp: boolean;
}

// Constants for HTTP status codes
const HTTP_STATUS_OK = 200;
const HTTP_STATUS_MULTIPLE_CHOICES = 300;

class Logger {

  private config: LoggerConfig = {
    enabled: true,
    level: "info",
    timestamp: true,
  };

  constructor() {
    // In production mode, disable logging
    if (import.meta.env.VITE_ENV_TYPE === "prod") {
      this.config.enabled = false;
    }
  }

  /**
   * Info logs
   */
  public info(message: string, ...args: unknown[]): void {
    this.log("info", message, ...args);
  }

  /**
   * Warns
   */
  public warn(message: string, ...args: unknown[]): void {
    this.log("warn", message, ...args);
  }

  /**
   * Errors
   */
  public error(message: string, error?: Error | unknown, ...args: unknown[]): void {
    if (error instanceof Error) {
      this.log("error", message, {
        message: error.message,
        stack: error.stack,
        ...args,
      });
    } else {
      this.log("error", message, error, ...args);
    }
  }

  /**
   * Debug logs (only in development mode)
   */
  public debug(message: string, ...args: unknown[]): void {
    if (import.meta.env.VITE_ENV_TYPE === "dev") {
      this.log("debug", message, ...args);
    }
  }

  /**
   * Logging API requests
   */
  public apiRequest(method: string, url: string, data?: unknown): void {
    this.debug(`API Request: ${method} ${url}`, data);
  }

  /**
   * Logging API responses
   */
  public apiResponse(method: string, url: string, status: number, data?: unknown): void {
    if (status >= HTTP_STATUS_OK && status < HTTP_STATUS_MULTIPLE_CHOICES) {
      this.debug(`API Response: ${method} ${url} - ${status}`, data);
    } else {
      this.warn(`API Response: ${method} ${url} - ${status}`, data);
    }
  }

  /**
   * Logging API errors
   */
  public apiError(method: string, url: string, error: unknown): void {
    this.error(`API Error: ${method} ${url}`, error);
  }

  /**
   * Group logging (with drop-down block)
   */
  public group(title: string, callback: () => void): void {
    if (!this.config.enabled) {
      return;
    }

    // eslint-disable-next-line no-console
    console.group(`📦 ${title}`);
    callback();
    // eslint-disable-next-line no-console
    console.groupEnd();
  }

  /**
   * Table (for object)
   */
  public table(data: unknown[]): void {
    if (!this.config.enabled) {
      return;
    }
    // eslint-disable-next-line no-console
    console.table(data);
  }

  /**
   * Enable/disable logs
   */
  public setEnabled(enabled: boolean): void {
    this.config.enabled = enabled;
  }

  /**
   * Enable/disable timestamp
   */
  public setTimestamp(enabled: boolean): void {
    this.config.timestamp = enabled;
  }

  /**
   * Formating timestamp
   */
  private getTimestamp(): string {
    const now = new Date();

    return now.toLocaleTimeString("de-DE", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  }

  /**
   * Basic logging
   */
  private log(level: LogLevel, message: string, ...args: unknown[]): void {
    if (!this.config.enabled) {
      return;
    }

    const timestamp = this.config.timestamp ? `[${this.getTimestamp()}]` : "";
    const prefix = `${timestamp} [${level.toUpperCase()}]`;

    switch (level) {
      case "info":
        // eslint-disable-next-line no-console
        console.log(prefix, message, ...args);
        break;
      case "warn":
        // eslint-disable-next-line no-console
        console.warn(prefix, message, ...args);
        break;
      case "error":
        // eslint-disable-next-line no-console
        console.error(prefix, message, ...args);
        break;
      case "debug":
        // eslint-disable-next-line no-console
        console.debug(prefix, message, ...args);
        break;
    }
  }

}

// Export singleton instance
export const logger = new Logger();

// Export the class to be able to create individual instances
export {Logger};
