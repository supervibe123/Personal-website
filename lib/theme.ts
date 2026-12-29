export const THEME_STORAGE_KEY = "mp-theme";

export type ThemeName = "field" | "ink";

/** Runs before first paint (inlined in the document head) so the saved theme never flashes. */
export const themeBootScript = `try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="ink"){document.documentElement.dataset.theme="ink"}}catch(e){}`;

export function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

export function getThemeSnapshot(): ThemeName {
  return document.documentElement.dataset.theme === "ink" ? "ink" : "field";
}

export function getServerThemeSnapshot(): ThemeName {
  return "field";
}

/** Reads the resolved field/ink colors at an element, honoring local inversions. */
export function readPalette(element: Element = document.documentElement) {
  const styles = getComputedStyle(element);
  return {
    field: styles.getPropertyValue("--field").trim() || "#ff8200",
    ink: styles.getPropertyValue("--ink").trim() || "#160b02",
  };
}
