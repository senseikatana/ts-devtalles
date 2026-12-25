import { LoggerService } from "./core/logger.service.ts";
import { useInitLessonTasks } from "./lessons.ts";
import "./lessons/01-tipos-basicos.ts";
import { useRenderCourse } from "./render-course.ts";
import "./style.css";
import { useThemeToggle } from "./theme.ts";

LoggerService.getInstance().useSetContext("ts-devtalles");

useThemeToggle();
useRenderCourse();
useInitLessonTasks();
