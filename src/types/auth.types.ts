import type { Role } from "./employee.types";

export interface IUser {
  id: string;
  name: string;
  position: string;
  role: Role;
}

export interface ILoginDto {
  employeeId: string;
}

export interface IAuthResponse {
  accessToken: string;
  user: IUser;
}
