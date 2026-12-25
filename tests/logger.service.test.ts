import { afterEach, beforeEach, describe, expect, spyOn, test } from "bun:test";
import {
  LoggerService,
  useLogger,
  useLoggerError,
  useLoggerWarn,
} from "../src/core/logger.service.ts";

describe("LoggerService (Singleton)", () => {
  let logSpy: ReturnType<typeof spyOn>;
  let warnSpy: ReturnType<typeof spyOn>;
  let errorSpy: ReturnType<typeof spyOn>;

  beforeEach(() => {
    logSpy = spyOn(console, "log").mockImplementation(() => {});
    warnSpy = spyOn(console, "warn").mockImplementation(() => {});
    errorSpy = spyOn(console, "error").mockImplementation(() => {});
    LoggerService.getInstance().useSetContext("");
  });

  afterEach(() => {
    logSpy.mockRestore();
    warnSpy.mockRestore();
    errorSpy.mockRestore();
    LoggerService.getInstance().useSetContext("");
  });

  test("getInstance siempre devuelve la misma instancia", () => {
    const first = LoggerService.getInstance();
    const second = LoggerService.getInstance();

    expect(first).toBe(second);
  });

  test("useLogger formatea contexto, emoji y datos", () => {
    LoggerService.getInstance().useSetContext("ts-devtalles");

    useLogger("📚 Sección 3 - Tipos Básicos", { section: 3 });

    expect(logSpy).toHaveBeenCalledWith(
      "[ts-devtalles] 📚 Sección 3 - Tipos Básicos",
      { section: 3 },
    );
  });

  test("useLoggerWarn y useLoggerError usan su nivel de consola", () => {
    useLoggerWarn("⚠️ Cuidado");
    useLoggerError("❌ Error");

    expect(warnSpy).toHaveBeenCalledWith("⚠️ Cuidado");
    expect(errorSpy).toHaveBeenCalledWith("❌ Error");
  });
});
