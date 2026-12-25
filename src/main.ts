import "./style.css";

// ── Barrel (index.ts) ────────────────────────────────────────────────
// Re-exporta la API pública de todos los módulos del proyecto.
export * from "./core/logger.service.ts";
export * from "./course.ts";
export * from "./render-course.ts";
export * from "./theme.ts";
export * from "./01-tipos/02-primitivos.ts";

// ── Bootstrap de la aplicación ───────────────────────────────────────
import { primitivos } from "./01-tipos/02-primitivos.ts";
import { Logger, LoggerService } from "./core/logger.service.ts";
import { useRenderCourse } from "./render-course.ts";
import { useThemeToggle } from "./theme.ts";

LoggerService.getInstance().useSetContext("ts-devtalles");

useThemeToggle();
useRenderCourse();

Logger("src/01-tipos/02-primitivos.ts", "log");

Logger(primitivos);
