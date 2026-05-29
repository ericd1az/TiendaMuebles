import CheckoutInput from "@/components/checkout/CheckoutInput";
import type { CheckoutFormData } from "@/components/checkout/types";

interface ShippingStepProps {
  data: CheckoutFormData;
  onChange: (field: keyof CheckoutFormData, value: string) => void;
}

export default function ShippingStep({ data, onChange }: ShippingStepProps) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-serif text-2xl text-lumina-text">Datos de envío</h2>
        <p className="mt-1 text-sm text-lumina-muted">
          Indica dónde deseas recibir tu pedido
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <CheckoutInput
          id="nombre"
          label="Nombre completo"
          value={data.nombre}
          onChange={(v) => onChange("nombre", v)}
          placeholder="María García"
          required
        />
        <CheckoutInput
          id="email"
          label="Correo electrónico"
          type="email"
          value={data.email}
          onChange={(v) => onChange("email", v)}
          placeholder="maria@email.com"
          required
        />
        <CheckoutInput
          id="telefono"
          label="Teléfono"
          type="tel"
          value={data.telefono}
          onChange={(v) => onChange("telefono", v)}
          placeholder="55 1234 5678"
          required
        />
        <CheckoutInput
          id="ciudad"
          label="Ciudad"
          value={data.ciudad}
          onChange={(v) => onChange("ciudad", v)}
          placeholder="Ciudad de México"
          required
        />
      </div>

      <CheckoutInput
        id="direccion"
        label="Dirección"
        value={data.direccion}
        onChange={(v) => onChange("direccion", v)}
        placeholder="Calle, número, colonia"
        required
      />

      <CheckoutInput
        id="cp"
        label="Código postal"
        value={data.cp}
        onChange={(v) => onChange("cp", v)}
        placeholder="01000"
        required
      />

      <div>
        <label htmlFor="notas" className="block text-sm font-medium text-lumina-text">
          Notas de entrega (opcional)
        </label>
        <textarea
          id="notas"
          value={data.notas}
          onChange={(e) => onChange("notas", e.target.value)}
          placeholder="Referencias, horario preferido..."
          rows={3}
          className="mt-2 w-full resize-none rounded-xl border border-gray-light bg-white px-4 py-3 text-sm text-lumina-text outline-none transition-colors focus:border-wood"
        />
      </div>
    </div>
  );
}
