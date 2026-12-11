import type { IAbsence } from "@/types/absence.types";
import type { ICalendarDay } from "@/types/calendar.types";
import type { ISODate } from "@/types/common.types";
import type { IDocument } from "@/types/document.types";
import { isActiveAbsence } from "./absence";
import {
  type IDeputyContext,
  type IDeputyResolution,
  absenceOn,
  availableFrom,
  resolveDeputy,
} from "./availability";
import {
  type CalendarIndex,
  addWorkingDays,
  shiftISODate,
  specialDaysOffBetween,
} from "./calendar";
import { periodsOverlap } from "./period";

export interface IDayRange {
  start: ISODate;
  end: ISODate;
  days: ICalendarDay[];
}

export const groupConsecutiveDays = (days: ICalendarDay[]): IDayRange[] =>
  days.reduce<IDayRange[]>((ranges, day) => {
    const last = ranges.at(-1);
    if (last && shiftISODate(last.end, 1) === day.date) {
      last.end = day.date;
      last.days.push(day);
    } else {
      ranges.push({ start: day.date, end: day.date, days: [day] });
    }
    return ranges;
  }, []);

export type DeadlineRisk = "none" | "delegated" | "absent_in_window" | "no_deputy" | "waiting";

export interface IStepDeadline {
  start: ISODate;
  due: ISODate;
  durationDays: number;
  extraDaysOff: IDayRange[];
  approverId: string;
  resolution: IDeputyResolution;
  risk: DeadlineRisk;
  absence: IAbsence | null;
  dueIfWaiting: ISODate | null;
}

export const stepDeadline = (
  calendar: CalendarIndex,
  step: { approverId: string; durationDays: number; start: ISODate; waitForReturn?: boolean },
  context: IDeputyContext,
): IStepDeadline => {
  const { approverId, durationDays, start } = step;

  const awayAtStart = step.waitForReturn ? absenceOn(context.absences, approverId, start) : null;
  if (awayAtStart) {
    const returns = availableFrom(calendar, approverId, start, context.absences);
    const waitingDue =
      returns === null ? null : addWorkingDays(calendar, returns, Math.max(durationDays - 1, 0));
    const due = waitingDue ?? addWorkingDays(calendar, start, durationDays);
    return {
      start,
      due,
      durationDays,
      extraDaysOff: groupConsecutiveDays(specialDaysOffBetween(calendar, start, due)),
      approverId,
      resolution: { status: "self", actorId: approverId, chain: [approverId] },
      risk: "waiting",
      absence: awayAtStart,
      dueIfWaiting: waitingDue,
    };
  }

  const due = addWorkingDays(calendar, start, durationDays);
  const resolution = resolveDeputy(approverId, start, context);
  const base = {
    start,
    due,
    durationDays,
    extraDaysOff: groupConsecutiveDays(specialDaysOffBetween(calendar, start, due)),
    approverId,
    resolution,
  };

  if (resolution.status === "deputy") {
    return {
      ...base,
      risk: "delegated",
      absence: absenceOn(context.absences, approverId, start),
      dueIfWaiting: null,
    };
  }

  if (resolution.status === "no_deputy" || resolution.status === "cycle") {
    const returns = availableFrom(calendar, approverId, start, context.absences);
    return {
      ...base,
      risk: "no_deputy",
      absence: absenceOn(context.absences, approverId, start),
      dueIfWaiting:
        returns === null ? null : addWorkingDays(calendar, returns, Math.max(durationDays - 1, 0)),
    };
  }

  const window = { start: shiftISODate(start, 1), end: due };
  const upcoming =
    context.absences.find(
      (a) => a.employeeId === approverId && isActiveAbsence(a) && periodsOverlap(a.period, window),
    ) ?? null;
  return {
    ...base,
    risk: upcoming ? "absent_in_window" : "none",
    absence: upcoming,
    dueIfWaiting: null,
  };
};

export interface IRouteStepDeadline extends IStepDeadline {
  stepId: string;
}

export const routeDeadlines = (
  calendar: CalendarIndex,
  document: IDocument,
  context: Omit<IDeputyContext, "documentType">,
): IRouteStepDeadline[] => {
  if (!document.routeStartedAt) return [];
  const result: IRouteStepDeadline[] = [];
  let start = document.routeStartedAt;
  for (const step of document.steps) {
    const deadline = stepDeadline(
      calendar,
      {
        approverId: step.delegatedToId ?? step.approverId,
        durationDays: step.durationDays,
        start,
        waitForReturn: !step.delegatedToId && step.waitForReturn,
      },
      { ...context, documentType: document.type },
    );
    result.push({ stepId: step.id, ...deadline });
    start = step.decidedAt ?? deadline.dueIfWaiting ?? deadline.due;
  }
  return result;
};
