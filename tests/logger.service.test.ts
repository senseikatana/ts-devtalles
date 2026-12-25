import { afterEach, beforeEach, describe, expect, spyOn, test } from "bun:test";
import { Logger, LoggerService } from "../src/core/logger.service.ts";

describe("Logger (Singleton + ConsoleType)", () => {
  let logSpy: ReturnType<typeof spyOn>;
  let infoSpy: ReturnType<typeof spyOn>;
  let warnSpy: ReturnType<typeof spyOn>;
  let errorSpy: ReturnType<typeof spyOn>;
  let tableSpy: ReturnType<typeof spyOn>;

  beforeEach(() => {
    logSpy = spyOn(console, "log").mockImplementation(() => {});
    infoSpy = spyOn(console, "info").mockImplementation(() => {});
    warnSpy = spyOn(console, "warn").mockImplementation(() => {});
    errorSpy = spyOn(console, "error").mockImplementation(() => {});
    tableSpy = spyOn(console, "table").mockImplementation(() => {});
    LoggerService.getInstance().useSetContext("");
  });

  afterEach(() => {
    logSpy.mockRestore();
    infoSpy.mockRestore();
    warnSpy.mockRestore();
    errorSpy.mockRestore();
    tableSpy.mockRestore();
    LoggerService.getInstance().useSetContext("");
  });

  test("getInstance siempre devuelve la misma instancia", () => {
    expect(LoggerService.getInstance()).toBe(LoggerService.getInstance());
  });

  test("Logger con string aplica el contexto y usa console.log", () => {
    LoggerService.getInstance().useSetContext("ts-devtalles");

    Logger("🚀 Curso iniciado");

    expect(logSpy).toHaveBeenCalledWith("[ts-devtalles] 🚀 Curso iniciado");
  });

  test("Logger con objeto registra el dato tal cual", () => {
    const data = { heroName: "Batman" };

    Logger(data);

    expect(logSpy).toHaveBeenCalledWith(data);
  });

  test("Logger con ConsoleType error usa console.error", () => {
    Logger("❌ Error", "error");

    expect(errorSpy).toHaveBeenCalledWith("❌ Error");
  });

  test("Logger con ConsoleType info usa console.info", () => {
    Logger("ℹ️ Info", "info");

    expect(infoSpy).toHaveBeenCalledWith("ℹ️ Info");
  });

  test("Logger con ConsoleType table usa console.table", () => {
    const rows = [{ id: 1 }];

    Logger(rows, "table");

    expect(tableSpy).toHaveBeenCalledWith(rows);
    expect(logSpy).not.toHaveBeenCalled();
  });

  test("Logger con ConsoleType clear llama a console.clear", () => {
    const clearSpy = spyOn(console, "clear").mockImplementation(() => {});

    Logger(undefined, "clear");

    expect(clearSpy).toHaveBeenCalled();
    clearSpy.mockRestore();
  });
});
