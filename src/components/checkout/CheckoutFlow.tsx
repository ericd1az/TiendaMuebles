"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { calculateTotal, formatPrice } from "@/lib/utils";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";
import CheckoutProgress from "@/components/checkout/CheckoutProgress";
import OrderSummary from "@/components/checkout/OrderSummary";
import ShippingStep from "@/components/checkout/ShippingStep";
import PaymentStep from "@/components/checkout/PaymentStep";
import ReviewStep from "@/components/checkout/ReviewStep";
import CheckoutSuccess from "@/components/checkout/CheckoutSuccess";
import {
  initialCheckoutForm,
  type CheckoutFormData,
} from "@/components/checkout/types";

function validateShipping(data: CheckoutFormData): boolean {
  return Boolean(
    data.nombre.trim() &&
      data.email.trim() &&
      data.telefono.trim() &&
      data.direccion.trim() &&
      data.ciudad.trim() &&
      data.cp.trim()
  );
}

function generateOrderNumber(): string {
  return `LH-${Date.now().toString().slice(-8)}`;
}

export default function CheckoutFlow() {
  const { items, subtotal, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<CheckoutFormData>(initialCheckoutForm);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [completedTotal, setCompletedTotal] = useState(0);

  const updateField = (field: keyof CheckoutFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step === 1 && !validateShipping(form)) {
      return;
    }
    if (step < 3) {
      setStep((s) => s + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep((s) => s - 1);
  };

  const handleConfirm = () => {
    setCompletedTotal(calculateTotal(subtotal));
    setOrderNumber(generateOrderNumber());
    setOrderComplete(true);
    clearCart();
  };

  if (items.length === 0 && !orderComplete) {
    return (
      <FadeIn className="py-24 text-center">
        <h1 className="font-serif text-3xl text-lumina-text">Tu carrito está vacío</h1>
        <p className="mt-3 text-sm text-lumina-muted">
          Agrega productos antes de continuar con el pago.
        </p>
        <div className="mt-8">
          <Button href="/catalogo">Ir al catálogo</Button>
        </div>
      </FadeIn>
    );
  }

  if (orderComplete) {
    return (
      <CheckoutSuccess
        orderNumber={orderNumber}
        email={form.email}
        total={completedTotal}
      />
    );
  }

  const total = calculateTotal(subtotal);

  return (
    <div className="bg-cream py-12">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Link
          href="/catalogo"
          className="inline-flex items-center gap-2 text-sm text-lumina-muted transition-colors hover:text-lumina-text"
        >
          <ArrowLeft size={16} />
          Seguir comprando
        </Link>

        <FadeIn className="mt-6">
          <h1 className="text-center font-serif text-3xl text-lumina-text sm:text-4xl">
            Finalizar compra
          </h1>
        </FadeIn>

        <CheckoutProgress currentStep={step} />

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="rounded-2xl bg-beige/50 p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  {step === 1 && (
                    <ShippingStep data={form} onChange={updateField} />
                  )}
                  {step === 2 && (
                    <PaymentStep data={form} onChange={updateField} />
                  )}
                  {step === 3 && <ReviewStep data={form} />}
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 flex flex-col-reverse gap-3 border-t border-gray-light/60 pt-6 sm:flex-row sm:justify-between">
                {step > 1 ? (
                  <Button variant="outline" onClick={handleBack}>
                    <span className="flex items-center gap-2">
                      <ArrowLeft size={16} />
                      Atrás
                    </span>
                  </Button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <Button
                    onClick={handleNext}
                    className={step === 1 && !validateShipping(form) ? "opacity-60" : ""}
                  >
                    <span className="flex items-center gap-2">
                      Continuar
                      <ArrowRight size={16} />
                    </span>
                  </Button>
                ) : (
                  <Button onClick={handleConfirm}>
                    Confirmar pedido · {formatPrice(total)}
                  </Button>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <OrderSummary />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
