export type Role = "employee" | "manager" | "hr" | "admin";

export interface IDepartment {
  id: string;
  name: string;
  headId: string;
  coverageThreshold: number;
}

export interface IEmployee {
  id: string;
  fullName: string;
  position: string;
  departmentId: string;
  managerId: string | null;
  deputyId: string | null;
  role: Role;
  hoursPerDay: number;
  email: string;
  hireDate: string;
  vacationCarryover: number;
}
