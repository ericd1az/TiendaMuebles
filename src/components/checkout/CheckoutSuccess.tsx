"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";
import { formatPrice } from "@/lib/utils";

interface CheckoutSuccessProps {
  orderNumber: string;
  email: string;
  total: number;
}

export default function CheckoutSuccess({
  orderNumber,
  email,
  total,
}: CheckoutSuccessProps) {
  return (
    <FadeIn className="mx-auto max-w-lg py-16 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-beige"
      >
        <CheckCircle size={40} className="text-wood-dark" />
      </motion.div>

      <h1 className="mt-6 font-serif text-3xl text-lumina-text">
        ¡Pedido confirmado!
      </h1>
      <p className="mt-3 text-sm text-lumina-muted">
        Gracias por tu compra. Hemos registrado tu pedido de demostración.
      </p>

      <div className="mt-8 rounded-2xl bg-white p-6 text-left shadow-sm">
        <p className="text-sm text-lumina-muted">Número de pedido</p>
        <p className="font-serif text-xl text-lumina-text">{orderNumber}</p>
        <div className="mt-4 border-t border-gray-light/60 pt-4">
          <p className="text-sm text-lumina-muted">
            Confirmación enviada a <span className="text-lumina-text">{email}</span>
          </p>
          <p className="mt-2 text-sm text-lumina-muted">
            Total pagado:{" "}
            <span className="font-medium text-wood-dark">{formatPrice(total)}</span>
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button href="/catalogo">Seguir comprando</Button>
        <Button href="/" variant="outline">
          Volver al inicio
        </Button>
      </div>
    </FadeIn>
  );
}
