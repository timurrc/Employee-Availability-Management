export type ISODate = string;

export interface IPeriod {
  start: ISODate;
  end: ISODate | null;
}

export interface IClosedPeriod {
  start: ISODate;
  end: ISODate;
}
