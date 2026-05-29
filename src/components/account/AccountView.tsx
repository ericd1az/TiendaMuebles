"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogOut, User, Shield } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-gray-light/40 py-4 last:border-0">
      <dt className="text-xs font-medium uppercase tracking-wide text-lumina-muted">
        {label}
      </dt>
      <dd className="mt-1 text-sm text-lumina-text">{value}</dd>
    </div>
  );
}

export default function AccountView() {
  const router = useRouter();
  const { user, isLoading, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/login");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !user) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-sm text-lumina-muted">Cargando...</p>
      </div>
    );
  }

  const isAdmin = user.role === "admin";

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <div className="bg-cream py-16">
      <div className="mx-auto max-w-2xl px-6 lg:px-8">
        <FadeIn>
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-beige">
              {isAdmin ? (
                <Shield size={28} className="text-wood-dark" />
              ) : (
                <User size={28} className="text-wood-dark" />
              )}
            </div>
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-wood-dark">
                {isAdmin ? "Administrador" : "Cliente"}
              </p>
              <h1 className="font-serif text-3xl text-lumina-text">{user.nombre}</h1>
              <p className="mt-1 text-sm text-lumina-muted">{user.email}</p>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.1} className="mt-8">
          <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-serif text-xl text-lumina-text">Datos de la cuenta</h2>

            <dl className="mt-4">
              <InfoRow label="Nombre completo" value={user.nombre} />
              <InfoRow label="Correo electrónico" value={user.email} />
              <InfoRow label="Teléfono" value={user.telefono} />
              <InfoRow label="Miembro desde" value={user.memberSince} />

              {isAdmin ? (
                <>
                  <InfoRow label="Departamento" value={user.departamento ?? "—"} />
                  <InfoRow label="Último acceso" value={user.ultimoAcceso ?? "—"} />
                </>
              ) : (
                <>
                  <InfoRow label="Dirección" value={user.direccion ?? "—"} />
                  <InfoRow
                    label="Ciudad"
                    value={
                      user.ciudad && user.cp
                        ? `${user.ciudad}, CP ${user.cp}`
                        : user.ciudad ?? "—"
                    }
                  />
                  <InfoRow
                    label="Pedidos realizados"
                    value={String(user.pedidosRealizados ?? 0)}
                  />
                </>
              )}
            </dl>
          </div>
        </FadeIn>

        <FadeIn delay={0.15} className="mt-6 flex flex-col gap-3 sm:flex-row">
          {isAdmin && (
            <Button href="/admin" variant="outline" className="flex-1">
              Ir al panel administrador
            </Button>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-wood-dark/30 px-6 py-3 text-sm font-medium text-lumina-text transition-colors hover:bg-beige"
          >
            <LogOut size={16} />
            Cerrar sesión
          </button>
        </FadeIn>

        {!isAdmin && (
          <p className="mt-6 text-center text-sm text-lumina-muted">
            ¿Eres administrador?{" "}
            <Link href="/login/admin" className="font-medium text-wood-dark hover:underline">
              Inicia sesión aquí
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
