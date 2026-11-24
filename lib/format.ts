export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export const isTodo = (text?: string) => !!text && text.startsWith("TODO");

// Dashed outline for anything you haven't filled in yet
export const todoStyle = (text?: string) =>
  isTodo(text)
    ? "rounded border border-dashed border-terracotta/50 px-2 py-1 text-ink-soft"
    : "";