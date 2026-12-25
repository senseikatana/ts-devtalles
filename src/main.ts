import "./style.css";

// ── Barrel (index.ts) ────────────────────────────────────────────────
// Re-exporta la API pública de todos los módulos del proyecto.
export * from "./core/logger.service.ts";
export * from "./course.ts";
export * from "./render-course.ts";
export * from "./theme.ts";
export * from "./03-tipos-basicos/01-inferencia.ts";

// ── Bootstrap de la aplicación ───────────────────────────────────────
import { heroName } from "./03-tipos-basicos/01-inferencia.ts";
import { Logger, LoggerService } from "./core/logger.service.ts";
import { useRenderCourse } from "./render-course.ts";
import { useThemeToggle } from "./theme.ts";

LoggerService.getInstance().useSetContext("ts-devtalles");

useThemeToggle();
useRenderCourse();

Logger("🚀 Iniciando el curso de TypeScript en DevTalles");
Logger("📚 Sección 3 - Tipos Básicos");
Logger(`Hero Name: ${heroName}`, `HeroName: ${heroName}`);
