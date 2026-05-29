import type { CheckoutFormData } from "@/components/checkout/types";

interface ReviewStepProps {
  data: CheckoutFormData;
}

export default function ReviewStep({ data }: ReviewStepProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl text-lumina-text">Revisa tu pedido</h2>
        <p className="mt-1 text-sm text-lumina-muted">
          Verifica que todo esté correcto antes de confirmar
        </p>
      </div>

      <div className="space-y-4">
        <section className="rounded-2xl bg-white p-5 shadow-sm">
          <h3 className="text-sm font-medium text-lumina-text">Envío a</h3>
          <p className="mt-2 text-sm text-lumina-muted">
            {data.nombre}
            <br />
            {data.direccion}
            <br />
            {data.ciudad}, CP {data.cp}
            <br />
            {data.telefono} · {data.email}
          </p>
          {data.notas && (
            <p className="mt-2 text-xs text-lumina-muted">
              Notas: {data.notas}
            </p>
          )}
        </section>

        <section className="rounded-2xl bg-white p-5 shadow-sm">
          <h3 className="text-sm font-medium text-lumina-text">Pago</h3>
          <p className="mt-2 text-sm text-lumina-muted">
            {data.metodoPago === "tarjeta"
              ? `Tarjeta terminada en ${data.numeroTarjeta.slice(-4) || "****"}`
              : "Transferencia bancaria"}
          </p>
        </section>
      </div>

      <p className="text-xs text-lumina-muted">
        Al confirmar, aceptas los términos de compra de Lumina Home (demostración sin cargo real).
      </p>
    </div>
  );
}
