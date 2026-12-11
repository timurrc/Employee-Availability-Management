import type { z } from "zod";
import type { sickLeaveSchema } from "@/schemas/sickLeave.schema";
import type { rejectSchema, vacationRequestSchema } from "@/schemas/vacation.schema";
import type { IPeriod, ISODate } from "./common.types";

export type AbsenceType = "vacation" | "unpaid" | "sick" | "trip" | "study" | "dayoff";

export type VacationStatus = "draft" | "pending" | "approved" | "rejected" | "cancelled";
export type SickLeaveStatus = "open" | "extended" | "closed";
export type AbsenceStatus = VacationStatus | SickLeaveStatus;

export interface IAbsence {
  id: string;
  employeeId: string;
  type: AbsenceType;
  period: IPeriod;
  status: AbsenceStatus;
  deputyId: string | null;
  comment?: string;
  elnNumber?: string;
  createdAt: string;
  decision?: IAbsenceDecision;
  extension?: IVacationExtension;
  elnHistory?: IElnRecord[];
}

export interface IVacationExtension {
  sickLeaveId: string;
  previousEnd: ISODate;
  days: number;
}

export interface IElnRecord {
  number: string;
  start: ISODate;
  end: ISODate | null;
}

export interface IAbsenceDecision {
  byId: string;
  at: string;
  reason?: string;
}

export type RequestType = Extract<AbsenceType, "vacation" | "unpaid" | "study">;

export interface ICreateAbsenceDto {
  employeeId: string;
  type: RequestType;
  period: { start: string; end: string };
  deputyId: string | null;
  comment?: string;
  status: "draft" | "pending";
}

export type IUpdateAbsenceDto = Omit<ICreateAbsenceDto, "employeeId">;

export interface IAbsenceStatusDto {
  status: Extract<VacationStatus, "pending" | "approved" | "rejected" | "cancelled">;
  byId: string;
  reason?: string;
}

export interface IOpenSickLeaveDto {
  employeeId: string;
  start: ISODate;
  end: ISODate | null;
  elnNumber: string;
}

export interface IExtendSickLeaveDto {
  end: ISODate | null;
  elnNumber?: string;
}

export interface ICloseSickLeaveDto {
  end: ISODate;
}

export interface IExtendVacationDto {
  end: ISODate;
  sickLeaveId: string | null;
  days: number;
}

export interface IDelegation {
  id: string;
  fromId: string;
  toId: string;
  period: IPeriod;
  reason: "absence" | "manual";
  documentTypes: string[];
  createdById?: string;
}

export type ICreateDelegationDto = Omit<IDelegation, "id" | "reason" | "period"> & {
  period: { start: ISODate; end: ISODate };
};

export type IVacationRequestForm = z.input<typeof vacationRequestSchema>;
export type IVacationRequestValues = z.output<typeof vacationRequestSchema>;
export type IRejectForm = z.infer<typeof rejectSchema>;
export type ISickLeaveForm = z.input<typeof sickLeaveSchema>;
export type ISickLeaveValues = z.output<typeof sickLeaveSchema>;
