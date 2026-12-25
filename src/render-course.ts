import { LESSONS } from "./course.ts";

function useEscapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function useHighlightTs(source: string): string {
  const escaped = useEscapeHtml(source);
  const pattern =
    /(\/\/[^\n]*)|('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`)|\b(const|let|var|export|import|from|type|interface|function|return|class|new|extends|implements|as|satisfies|true|false|null|undefined|if|else|for|while|switch|case|break|continue|default|this|of|in|typeof|keyof|readonly|public|private|protected|static|async|await|yield)\b|\b(string|number|boolean|any|unknown|never|void|object|bigint|symbol|enum)\b|\b(\d+(?:\.\d+)?)\b/g;

  return escaped.replace(
    pattern,
    (match, comment, str, keyword, type, num): string => {
      if (comment) {
        return `<span class="tok-comment">${comment}</span>`;
      }
      if (str) {
        return `<span class="tok-string">${str}</span>`;
      }
      if (keyword) {
        return `<span class="tok-keyword">${keyword}</span>`;
      }
      if (type) {
        return `<span class="tok-type">${type}</span>`;
      }
      if (num) {
        return `<span class="tok-number">${num}</span>`;
      }
      return match;
    },
  );
}

function useSetText(id: string, value: string): void {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = value;
  }
}

export function useRenderCourse(): void {
  const lesson = LESSONS[0];
  if (!lesson) {
    return;
  }

  useSetText("lesson-filename", lesson.filename);

  const code = document.getElementById("lesson-code");
  if (code) {
    // INVARIANTE de seguridad: useEscapeHtml DEBE ejecutarse antes de
    // useHighlightTs. Nunca reordenar el pipeline, o se reintroduce XSS.
    code.innerHTML = useHighlightTs(lesson.source);
  }
}
