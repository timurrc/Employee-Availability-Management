import type { ISODate } from "./common.types";

export type DocumentType = "contract" | "order" | "memo" | "invoice";
export type ApprovalStatus = "waiting" | "in_progress" | "approved" | "rejected";

export interface IApprovalStep {
  id: string;
  approverId: string;
  durationDays: number;
  status: ApprovalStatus;
  delegatedToId?: string;
  decidedAt?: ISODate;
  waitForReturn?: boolean;
  comment?: string;
}

export type DocumentStatus = "draft" | "in_progress" | "approved" | "rejected";

export interface ICreateDocumentDto {
  title: string;
  type: DocumentType;
  authorId: string;
}

export interface IRouteDto {
  steps: {
    id?: string;
    approverId: string;
    durationDays: number;
    delegatedToId?: string;
    waitForReturn?: boolean;
  }[];
}

export interface IStepPatchDto {
  delegatedToId?: string | null;
  waitForReturn?: boolean;
}

export interface IDecisionDto {
  byId: string;
  decision: "approved" | "rejected";
  reason?: string;
}

export interface IDocument {
  id: string;
  number: string;
  title: string;
  type: DocumentType;
  authorId: string;
  createdAt: ISODate;
  routeStartedAt: ISODate | null;
  steps: IApprovalStep[];
}
