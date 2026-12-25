const THEME_STORAGE_KEY = "ts-devtalles-theme";

function useSyncToggle(button: HTMLButtonElement): void {
  const isDark = document.documentElement.classList.contains("dark");
  const label = isDark ? "Cambiar a tema claro" : "Cambiar a tema oscuro";

  button.setAttribute("aria-label", label);
  button.setAttribute("title", label);
}

export function useThemeToggle(): void {
  const button = document.querySelector<HTMLButtonElement>("#theme-toggle");

  if (!button) {
    return;
  }

  useSyncToggle(button);

  button.addEventListener("click", () => {
    const isDark = document.documentElement.classList.toggle("dark");

    localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    useSyncToggle(button);
  });

  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (event) => {
      if (localStorage.getItem(THEME_STORAGE_KEY)) {
        return;
      }

      document.documentElement.classList.toggle("dark", event.matches);
      useSyncToggle(button);
    });
}
