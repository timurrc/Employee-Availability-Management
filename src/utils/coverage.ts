export type CoverageZone = "ok" | "near" | "below";

export const coverageZone = (percent: number, threshold: number): CoverageZone => {
  if (percent < threshold) return "below";
  if (percent < threshold + 10) return "near";
  return "ok";
};
