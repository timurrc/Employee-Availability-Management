import type { AbsenceType, RequestType } from "@/types/absence.types";
import type { Role } from "@/types/employee.types";

export type VacationTab = "mine" | "queue" | "all";

export const VACATION_TAB_LABELS: Record<VacationTab, string> = {
  mine: "Мои отпуска",
  queue: "На согласовании",
  all: "Все заявки",
};

export const VACATION_TABS_BY_ROLE: Record<Role, VacationTab[]> = {
  employee: ["mine"],
  manager: ["mine", "queue", "all"],
  hr: ["mine", "all"],
  admin: ["mine", "all"],
};

export const REQUEST_TYPES: { value: RequestType; label: string }[] = [
  { value: "vacation", label: "Ежегодный оплачиваемый" },
  { value: "unpaid", label: "Без сохранения" },
  { value: "study", label: "Учебный" },
];

export const MAX_REQUEST_AHEAD_DAYS = 365;

export const OVERLAP_PHRASE: Record<AbsenceType, string> = {
  vacation: "вашим отпуском",
  unpaid: "вашим отпуском без сохранения",
  sick: "вашим больничным",
  trip: "вашей командировкой",
  study: "вашим учебным отпуском",
  dayoff: "вашим отгулом",
};

export const REJECT_REASONS = ["Пересечение с отпусками команды", "Проектный срок"];

export const UNDO_TOAST_MS = 5000;

export const QUEUE_TIMELINE_PADDING_DAYS = 3;
