type LogLevel = "info" | "warn" | "error" | "debug";

class Logger {
  private log(level: LogLevel, message: string, data?: any) {
    const timestamp = new Date().toISOString();
    const formattedMessage = `[${timestamp}] [${level.toUpperCase()}] ${message}`;

    switch (level) {
      case "info":
        console.info(formattedMessage, data ? data : "");
        break;
      case "warn":
        console.warn(formattedMessage, data ? data : "");
        break;
      case "error":
        console.error(formattedMessage, data ? data : "");
        // In the future, this can be hooked up to Cloud Logging / Crashlytics
        break;
      case "debug":
        if (import.meta.env.DEV) {
          console.debug(formattedMessage, data ? data : "");
        }
        break;
    }
  }

  info(message: string, data?: any) {
    this.log("info", message, data);
  }

  warn(message: string, data?: any) {
    this.log("warn", message, data);
  }

  error(message: string, error?: Error | unknown, data?: any) {
    this.log("error", message, { error, ...data });
  }

  debug(message: string, data?: any) {
    this.log("debug", message, data);
  }
}

export const log = new Logger();
