import { Check } from "lucide-react";
import { CHECKOUT_STEPS } from "@/components/checkout/types";

interface CheckoutProgressProps {
  currentStep: number;
}

export default function CheckoutProgress({ currentStep }: CheckoutProgressProps) {
  return (
    <nav aria-label="Progreso del checkout" className="mb-10">
      <ol className="flex items-center justify-center gap-2 sm:gap-4">
        {CHECKOUT_STEPS.map((step, index) => {
          const stepNumber = index + 1;
          const isComplete = currentStep > stepNumber;
          const isActive = currentStep === stepNumber;

          return (
            <li key={step.id} className="flex items-center gap-2 sm:gap-4">
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                    isComplete
                      ? "bg-wood-dark text-white"
                      : isActive
                        ? "bg-wood-dark text-white"
                        : "bg-beige text-lumina-muted"
                  }`}
                >
                  {isComplete ? <Check size={16} /> : stepNumber}
                </div>
                <span
                  className={`hidden text-xs sm:block ${
                    isActive || isComplete ? "text-lumina-text" : "text-lumina-muted"
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {index < CHECKOUT_STEPS.length - 1 && (
                <div
                  className={`mb-5 h-px w-8 sm:w-16 ${
                    isComplete ? "bg-wood-dark" : "bg-gray-light"
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
