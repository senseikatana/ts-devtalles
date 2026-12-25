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

  test("Logger con mensaje usa console.log y aplica el contexto", () => {
    LoggerService.getInstance().useSetContext("ts-devtalles");

    Logger("🚀 Curso iniciado");

    expect(logSpy).toHaveBeenCalledWith("[ts-devtalles] 🚀 Curso iniciado");
  });

  test("Logger con data y contenido adjunta el dato", () => {
    Logger({ heroName: "Batman" }, "🦸 Hero");

    expect(logSpy).toHaveBeenCalledWith("🦸 Hero", { heroName: "Batman" });
  });

  test("Logger con ConsoleType error usa console.error", () => {
    Logger("boom", "❌ Error", "error");

    expect(errorSpy).toHaveBeenCalledWith("❌ Error", "boom");
  });

  test("Logger con ConsoleType table usa console.table", () => {
    const rows = [{ id: 1 }];

    Logger(rows, "📖 Tabla", "table");

    expect(logSpy).toHaveBeenCalledWith("📖 Tabla");
    expect(tableSpy).toHaveBeenCalledWith(rows);
  });

  test("Logger con ConsoleType clear llama a console.clear", () => {
    const clearSpy = spyOn(console, "clear").mockImplementation(() => {});

    Logger(undefined, "", "clear");

    expect(clearSpy).toHaveBeenCalled();
    clearSpy.mockRestore();
  });
});
