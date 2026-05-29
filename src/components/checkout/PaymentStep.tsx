import { CreditCard, Landmark } from "lucide-react";
import CheckoutInput from "@/components/checkout/CheckoutInput";
import type { CheckoutFormData, PaymentMethod } from "@/components/checkout/types";

interface PaymentStepProps {
  data: CheckoutFormData;
  onChange: (field: keyof CheckoutFormData, value: string) => void;
}

const methods: { id: PaymentMethod; label: string; icon: typeof CreditCard }[] = [
  { id: "tarjeta", label: "Tarjeta de crédito o débito", icon: CreditCard },
  { id: "transferencia", label: "Transferencia bancaria", icon: Landmark },
];

export default function PaymentStep({ data, onChange }: PaymentStepProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl text-lumina-text">Método de pago</h2>
        <p className="mt-1 text-sm text-lumina-muted">
          Selecciona cómo deseas pagar (solo demostración visual)
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {methods.map((method) => (
          <button
            key={method.id}
            type="button"
            onClick={() => onChange("metodoPago", method.id)}
            className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition-colors ${
              data.metodoPago === method.id
                ? "border-wood-dark bg-beige"
                : "border-gray-light bg-white hover:border-wood/50"
            }`}
          >
            <method.icon
              size={22}
              className={
                data.metodoPago === method.id ? "text-wood-dark" : "text-lumina-muted"
              }
            />
            <span className="text-sm font-medium text-lumina-text">{method.label}</span>
          </button>
        ))}
      </div>

      {data.metodoPago === "tarjeta" ? (
        <div className="space-y-5 rounded-2xl bg-white p-5 shadow-sm">
          <CheckoutInput
            id="titular"
            label="Titular de la tarjeta"
            value={data.titular}
            onChange={(v) => onChange("titular", v)}
            placeholder="Como aparece en la tarjeta"
          />
          <CheckoutInput
            id="numeroTarjeta"
            label="Número de tarjeta"
            value={data.numeroTarjeta}
            onChange={(v) => onChange("numeroTarjeta", v)}
            placeholder="0000 0000 0000 0000"
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <CheckoutInput
              id="vencimiento"
              label="Vencimiento"
              value={data.vencimiento}
              onChange={(v) => onChange("vencimiento", v)}
              placeholder="MM/AA"
            />
            <CheckoutInput
              id="cvv"
              label="CVV"
              value={data.cvv}
              onChange={(v) => onChange("cvv", v)}
              placeholder="123"
            />
          </div>
          <p className="text-xs text-lumina-muted">
            Los datos no se procesan ni se almacenan. Es una simulación visual.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl bg-beige p-5 text-sm text-lumina-muted">
          <p className="font-medium text-lumina-text">Datos para transferencia</p>
          <p className="mt-3">Banco: Lumina Home Demo</p>
          <p>CLABE: 0123 4567 8901 234567</p>
          <p>Referencia: Tu nombre al confirmar</p>
          <p className="mt-3 text-xs">
            Recibirás instrucciones por correo una vez confirmado el pedido (demo).
          </p>
        </div>
      )}
    </div>
  );
}
