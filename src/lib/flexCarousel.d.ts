export function initFlexCarousel(
  container: HTMLElement,
  options?: Record<string, unknown>,
): { destroy: () => void; setItems: (items: unknown[]) => void }