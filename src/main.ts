import "./style.css";
import { HERONAME } from "./03-tipos-basicos/01-inferencia.ts";
import { LoggerService, useLogger } from "./core/logger.service.ts";
import { useThemeToggle } from "./theme.ts";

LoggerService.getInstance().useSetContext("ts-devtalles");

useThemeToggle();

useLogger("🚀 Iniciando el curso de TypeScript en DevTalles");
useLogger("📚 Sección 3 - Tipos Básicos");
useLogger(`🦸 Hero name: ${HERONAME}`, { heroName: HERONAME });
