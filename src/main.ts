import { Logger, LoggerService } from "./core/logger.service.ts";
import { useInitLessonTasks } from "./lessons.ts";
import { useRenderCourse } from "./render-course.ts";
import "./style.css";
import { useThemeToggle } from "./theme.ts";

LoggerService.getInstance().useSetContext("ts-devtalles");

useThemeToggle();
useRenderCourse();
useInitLessonTasks();

// 03: any vs unknown:
let avengers: any = "Iron Man";
let justiceLeague: unknown = "Superman";

Logger({ avengers, justiceLeague }, "table");

// 04: Arrays vs Tuplas
export let numbers = [2, 4, 6, 8, 12, 14];
