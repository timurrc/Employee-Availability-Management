import type { ISODate } from "./common.types";

export type DayKind = "workday" | "weekend" | "holiday";

export interface ICalendarDay {
  date: ISODate;
  kind: DayKind;
  isShortened: boolean;
  isTransfer: boolean;
  note?: string;
}

export interface ICalendarYearSource {
  year: number;
  source: string;
  holidays: { date: ISODate; note: string }[];
  extraDaysOff: { date: ISODate; note: string }[];
  workingWeekends: { date: ISODate; note: string }[];
  shortened: ISODate[];
  expectedWorkingDays?: number;
}

export interface ISetCalendarDayDto {
  kind: DayKind;
  isShortened: boolean;
  note?: string;
}

export interface ICalendarYear {
  year: number;
  source: string;
  expectedWorkingDays?: number;
  days: ICalendarDay[];
}
