import { Logger } from "./core/logger.service.ts";

export interface LessonTask {
  id: string;
  title: string;
  done: boolean;
}

const STORAGE_KEY = "ts-devtalles-lessons";

const DEFAULT_LESSONS: LessonTask[] = [
  { id: "inferencia", title: "Inferencia de tipos", done: false },
  { id: "primitivos", title: "Primitivos", done: false },
];

function useLoadLessons(): LessonTask[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as LessonTask[];
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // ignore
  }

  return DEFAULT_LESSONS.map((lesson) => ({ ...lesson }));
}

function useSaveLessons(lessons: LessonTask[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lessons));
}

export function useInitLessonTasks(): void {
  const list = document.getElementById("lesson-tasks");
  const addButton = document.getElementById("add-lesson");

  if (!list || !addButton) {
    return;
  }

  const listEl = list;
  const addEl = addButton;

  let lessons = useLoadLessons();

  function useCreateRow(lesson: LessonTask): HTMLLIElement {
    const li = document.createElement("li");
    li.className = "task-row";
    if (lesson.done) {
      li.classList.add("is-done");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-check";
    checkbox.checked = lesson.done;
    checkbox.setAttribute("aria-label", "Marcar lección como completada");
    checkbox.addEventListener("change", () => {
      lesson.done = checkbox.checked;
      li.classList.toggle("is-done", lesson.done);
      useSaveLessons(lessons);
      Logger(
        lesson.done
          ? `✅ ${lesson.title} completada`
          : `⭕ ${lesson.title} pendiente`,
      );
    });

    const title = document.createElement("span");
    title.className = "task-title";
    title.contentEditable = "true";
    title.setAttribute("role", "textbox");
    title.textContent = lesson.title;
    title.addEventListener("input", () => {
      lesson.title = title.textContent?.trim() ?? "";
      useSaveLessons(lessons);
    });

    const button = document.createElement("button");
    button.type = "button";
    button.className = "task-btn";
    button.textContent = "Continuar";
    button.addEventListener("click", () => {
      lesson.done = true;
      checkbox.checked = true;
      li.classList.add("is-done");
      useSaveLessons(lessons);
      Logger(`✅ ${lesson.title} completada`);
    });

    li.append(checkbox, title, button);
    return li;
  }

  function useRender(): void {
    listEl.innerHTML = "";
    for (const lesson of lessons) {
      listEl.appendChild(useCreateRow(lesson));
    }
  }

  addEl.addEventListener("click", () => {
    lessons.push({
      id: crypto.randomUUID(),
      title: "Nueva lección",
      done: false,
    });
    useSaveLessons(lessons);
    useRender();

    const title =
      listEl.lastElementChild?.querySelector<HTMLElement>(".task-title");
    if (title) {
      title.focus();
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(title);
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
  });

  useRender();
}
