import type { CourseLesson } from "./types/types";
import tiposBasicosSource from "./lessons/01-tipos-basicos.ts?raw";

export const LESSONS: CourseLesson[] = [
  {
    id: "leccion-inferencia",
    filename: "01-tipos-basicos.ts",
    source: tiposBasicosSource,
  },
];
