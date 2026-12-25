import "./style.css";
import { HeroName } from "./03-tipos-basicos/01-inferencia.ts";
import { Logger, LoggerService } from "./core/logger.service.ts";
import { useRenderCourse } from "./render-course.ts";
import { useThemeToggle } from "./theme.ts";

LoggerService.getInstance().useSetContext("ts-devtalles");

useThemeToggle();
useRenderCourse();

Logger("🚀 Iniciando el curso de TypeScript en DevTalles");
Logger("📚 Sección 3 - Tipos Básicos");
Logger({ heroName: HeroName }, `🦸 ${HeroName}`);
