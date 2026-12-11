export const SIDEBAR_WIDTH = {
  min: 200,
  max: 400,
  initial: 256,
  step: 16,
} as const;

export const clampSidebarWidth = (width: number) =>
  Math.round(Math.min(SIDEBAR_WIDTH.max, Math.max(SIDEBAR_WIDTH.min, width)));
