export type PaymentMethod = "tarjeta" | "transferencia";

export interface CheckoutFormData {
  nombre: string;
  email: string;
  telefono: string;
  direccion: string;
  ciudad: string;
  cp: string;
  notas: string;
  metodoPago: PaymentMethod;
  titular: string;
  numeroTarjeta: string;
  vencimiento: string;
  cvv: string;
}

export const initialCheckoutForm: CheckoutFormData = {
  nombre: "",
  email: "",
  telefono: "",
  direccion: "",
  ciudad: "",
  cp: "",
  notas: "",
  metodoPago: "tarjeta",
  titular: "",
  numeroTarjeta: "",
  vencimiento: "",
  cvv: "",
};

export const CHECKOUT_STEPS = [
  { id: 1, label: "Envío" },
  { id: 2, label: "Pago" },
  { id: 3, label: "Confirmar" },
] as const;
