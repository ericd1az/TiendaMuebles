import type { User, UserRole } from "@/types/auth";

export function createMockUser(role: UserRole, email: string): User {
  if (role === "admin") {
    return {
      id: "admin-1",
      role: "admin",
      nombre: "Carlos Mendoza",
      email: email || "admin@luminahome.com",
      telefono: "+52 55 9876 5432",
      memberSince: "Enero 2024",
      departamento: "Administración general",
      ultimoAcceso: "Hoy, 10:30 a.m.",
    };
  }

  return {
    id: "cliente-1",
    role: "cliente",
    nombre: "María García López",
    email: email || "maria.garcia@email.com",
    telefono: "+52 55 1234 5678",
    direccion: "Av. Reforma 222, Col. Juárez",
    ciudad: "Ciudad de México",
    cp: "06600",
    memberSince: "Marzo 2025",
    pedidosRealizados: 3,
  };
}
