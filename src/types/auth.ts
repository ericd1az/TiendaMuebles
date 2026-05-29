export type UserRole = "cliente" | "admin";

export interface User {
  id: string;
  role: UserRole;
  nombre: string;
  email: string;
  telefono: string;
  direccion?: string;
  ciudad?: string;
  cp?: string;
  memberSince: string;
  departamento?: string;
  ultimoAcceso?: string;
  pedidosRealizados?: number;
}
