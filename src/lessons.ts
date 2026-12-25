import { Logger } from "./core/logger.service.ts";
import type { LessonTask } from "./types/types.ts";

const STORAGE_KEY = "ts-devtalles-lessons";

const DEFAULT_LESSONS: LessonTask[] = [
  { id: "inferencia", title: "Inferencia de tipos", done: false },
  { id: "primitivos", title: "Primitivos", done: false },
];

/** Valida que un valor desconocido tenga la forma de `LessonTask`. */
function isLessonTask(value: unknown): value is LessonTask {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    typeof record.title === "string" &&
    typeof record.done === "boolean"
  );
}

function useLoadLessons(): LessonTask[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        // Descarta entradas corruptas en vez de propagar datos mal formados.
        return parsed.filter((item): item is LessonTask => isLessonTask(item));
      }
    }
  } catch {
    // ignore: JSON inválido o almacenamiento no disponible
  }

  return DEFAULT_LESSONS.map((lesson) => ({ ...lesson }));
}

function useSaveLessons(lessons: LessonTask[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lessons));
  } catch {
    // ignore: almacenamiento no disponible (modo privado, cuota, etc.)
  }
}

function useUpdateProgress(lessons: LessonTask[]): void {
  const total = lessons.length;
  const done = lessons.filter((lesson) => lesson.done).length;

  const text = document.getElementById("lesson-progress-text");
  if (text) {
    text.textContent = `${done} / ${total}`;
  }

  const bar = document.getElementById("lesson-progress-bar");
  if (bar) {
    const percent = total === 0 ? 0 : Math.round((done / total) * 100);
    bar.style.width = `${percent}%`;
  }

  const count = document.getElementById("module-lesson-count");
  if (count) {
    count.textContent = `${total} ${total === 1 ? "lección" : "lecciones"}`;
  }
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
      useUpdateProgress(lessons);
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
    title.setAttribute("aria-label", "Nombre de la lección");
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
      useUpdateProgress(lessons);
      Logger(`✅ ${lesson.title} completada`);
    });

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "task-del";
    remove.setAttribute("aria-label", "Eliminar lección");
    remove.textContent = "×";
    remove.addEventListener("click", () => {
      lessons = lessons.filter((item) => item.id !== lesson.id);
      useSaveLessons(lessons);
      useUpdateProgress(lessons);
      useRender();
      Logger(`🗑️ ${lesson.title} eliminada`);
    });

    li.append(checkbox, title, button, remove);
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
    useUpdateProgress(lessons);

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
  useUpdateProgress(lessons);
}
