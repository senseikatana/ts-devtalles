import inferenciaSource from "./01-tipos/01-inferencia.ts?raw";

export interface CourseLesson {
  id: string;
  number: string;
  title: string;
  filename: string;
  status: "en-curso" | "completa" | "pendiente";
  source: string;
}

export const LESSONS: CourseLesson[] = [
  {
    id: "leccion-inferencia",
    number: "01",
    title: "Inferencia de tipos",
    filename: "01-inferencia.ts",
    status: "en-curso",
    source: inferenciaSource,
  },
];
