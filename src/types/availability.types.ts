import type { IAvailability, IDeputyResolution } from "@/core/availability";
import type { IAbsence } from "./absence.types";

export interface IPersonStatus {
  availability: IAvailability;
  upcoming: IAbsence | null;
  deputy: IDeputyResolution;
}
