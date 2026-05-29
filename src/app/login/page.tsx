import Link from "next/link";
import LoginForm from "@/components/login/LoginForm";

export default function LoginClientePage() {
  return (
    <div className="w-full max-w-md">
      <LoginForm
        title="Iniciar sesión"
        subtitle="Accede a tu cuenta de cliente"
        role="cliente"
      />
      <p className="mt-6 text-center text-sm text-lumina-muted">
        ¿Eres administrador?{" "}
        <Link href="/login/admin" className="font-medium text-wood-dark hover:underline">
          Ingresa aquí
        </Link>
      </p>
    </div>
  );
}
