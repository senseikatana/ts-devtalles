/**
 * LoggerService - Singleton para logging
 * Aplica el patrón Singleton para garantizar una única instancia de logger.
 */
export type ConsoleType = "log" | "info" | "warn" | "error" | "table" | "clear";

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
   * Registra `data` en consola usando el método nativo indicado en `consoleType`.
   * Si `data` es un string, se le aplica el prefijo de contexto.
   */
  useLog(data: unknown, consoleType: ConsoleType = "log"): void {
    if (consoleType === "clear") {
      console.clear();
      return;
    }

    if (consoleType === "table") {
      console.table(data);
      return;
    }

    const output = typeof data === "string" ? this.useFormat(data) : data;
    console[consoleType](output);
  }
}

/** Logger - envuelve LoggerService con la firma `Logger(data, consoleType)`. */
export function Logger(data: unknown, consoleType: ConsoleType = "log"): void {
  LoggerService.getInstance().useLog(data, consoleType);
}
