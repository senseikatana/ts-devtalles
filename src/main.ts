import "./style.css";
import { heroName } from "./03-tipos-basicos/01-inferencia.ts";
import { LoggerService, useLogger } from "./core/logger.service.ts";

LoggerService.getInstance().useSetContext("ts-devtalles");

useLogger("🚀 Iniciando el curso de TypeScript en DevTalles");
useLogger("📚 Sección 3 - Tipos Básicos");
useLogger(`🦸 Hero name: ${heroName}`, { heroName });
