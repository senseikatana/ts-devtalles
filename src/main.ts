import "./style.css";

// ── Barrel (index.ts) ────────────────────────────────────────────────
// Re-exporta la API pública de todos los módulos del proyecto.
export * from "./01-tipos/02-primitivos.ts";
export * from "./core/logger.service.ts";
export * from "./course.ts";
export * from "./lessons.ts";
export * from "./render-course.ts";
export * from "./theme.ts";

// ── Bootstrap de la aplicación ───────────────────────────────────────
import { primitivos } from "./01-tipos/02-primitivos.ts";
import { Logger, LoggerService } from "./core/logger.service.ts";
import { useInitLessonTasks } from "./lessons.ts";
import { useRenderCourse } from "./render-course.ts";
import { useThemeToggle } from "./theme.ts";

LoggerService.getInstance().useSetContext("ts-devtalles");

useThemeToggle();
useRenderCourse();
useInitLessonTasks();

Logger(
  {
    number: primitivos.number,
    string: primitivos.string,
    boolean: primitivos.boolean,
    bigint: primitivos.bigint,
    symbol: primitivos.symbol,
    undefined: primitivos.undefined,
    null: primitivos.null,
  },
  "table",
);
