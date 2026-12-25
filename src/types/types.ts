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
  filename: string;
  source: string;
}
export interface LessonTask {
  id: string;
  title: string;
  done: boolean;
}
