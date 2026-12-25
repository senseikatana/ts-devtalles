export type Primitivos = {
  boolean: boolean;
  number: number;
  string: string;
  bigint: bigint;
  symbol: symbol;
  undefined: undefined;
  null: null;
};

export interface CourseLesson {
  id: string;
  number: string;
  title: string;
  filename: string;
  status: "en-curso" | "completa" | "pendiente";
  source: string;
}
export interface LessonTask {
  id: string;
  title: string;
  done: boolean;
}
