import Link from "next/link";
import LoginForm from "@/components/login/LoginForm";

export default function LoginAdminPage() {
  return (
    <div className="w-full max-w-md">
      <LoginForm
        title="Panel administrador"
        subtitle="Acceso exclusivo para el equipo Lumina Home"
        role="admin"
      />
      <p className="mt-6 text-center text-sm text-lumina-muted">
        <Link href="/login" className="hover:underline">
          Soy cliente
        </Link>
      </p>
    </div>
  );
}
