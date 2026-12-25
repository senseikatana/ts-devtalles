/**
 * LoggerService - Singleton para logging
 * Aplica el patrón Singleton para garantizar una única instancia de logger.
 * La API replica la de `katanakit-js`.
 */
export type LogLevel = "log" | "warn" | "error";

export class LoggerService {
  private static instance: LoggerService | undefined;

  /** Optional prefix prepended to every message. Empty = no prefix (default). */
  private context = "";

  /** Constructor privado - enforce singleton */
  private constructor() {}

  /** Obtiene la instancia única del LoggerService (Singleton) */
  static getInstance(): LoggerService {
    if (!LoggerService.instance) {
      LoggerService.instance = new LoggerService();
    }

    return LoggerService.instance;
  }

  /** Configura el prefijo de contexto. Vacío ("") lo elimina. */
  useSetContext(context: string): void {
    this.context = context;
  }

  /** Builds the effective message: `[context] message` only when a context is set. */
  private useFormat(message: string): string {
    return this.context ? `[${this.context}] ${message}` : message;
  }

  /**
   * Logs a message with optional data and level.
   * Maps directly onto the native `console` methods (`log`, `warn`, `error`).
   */
  useLog(message: string, data?: unknown, level: LogLevel = "log"): void {
    if (data !== undefined) {
      console[level](this.useFormat(message), data);
      return;
    }

    console[level](this.useFormat(message));
  }

  /** Logs a message at the "warn" level. */
  useLogWarn(message: string, data?: unknown): void {
    this.useLog(message, data, "warn");
  }

  /** Logs a message at the "error" level. */
  useLogError(message: string, data?: unknown): void {
    this.useLog(message, data, "error");
  }

  /** Clears the console. */
  useClear(): void {
    console.clear();
  }

  /** Displays tabular data in the console. */
  useTable(data: unknown): void {
    console.table(data);
  }
}

/** Wrapper para LoggerService - mantiene el mismo API que katanakit-js */
export function useLogger(
  message: string,
  data?: unknown,
  level: LogLevel = "log",
): void {
  LoggerService.getInstance().useLog(message, data, level);
}

/** Wrapper para LoggerService */
export function useLoggerWarn(message: string, data?: unknown): void {
  LoggerService.getInstance().useLogWarn(message, data);
}

/** Wrapper para LoggerService */
export function useLoggerError(message: string, data?: unknown): void {
  LoggerService.getInstance().useLogError(message, data);
}

/** Wrapper para LoggerService */
export function useLoggerClear(): void {
  LoggerService.getInstance().useClear();
}

/** Wrapper para LoggerService */
export function useLoggerTable(data: unknown): void {
  LoggerService.getInstance().useTable(data);
}
