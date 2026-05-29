"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";
import { useAuth } from "@/context/AuthContext";
import type { UserRole } from "@/types/auth";

interface LoginFormProps {
  title: string;
  subtitle: string;
  role: UserRole;
}

export default function LoginForm({ title, subtitle, role }: LoginFormProps) {
  const router = useRouter();
  const { login, isAuthenticated, isLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace("/cuenta");
    }
  }, [isLoading, isAuthenticated, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, role);
    router.push("/cuenta");
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[320px] items-center justify-center">
        <p className="text-sm text-lumina-muted">Cargando...</p>
      </div>
    );
  }

  return (
    <FadeIn>
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-sm shadow-wood-dark/5 sm:p-10">
        <h1 className="font-serif text-3xl text-lumina-text">{title}</h1>
        <p className="mt-2 text-sm text-lumina-muted">{subtitle}</p>
        <p className="mt-1 text-xs text-lumina-muted">
          Demo: cualquier correo y contraseña funcionan.
        </p>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-lumina-text">
              Correo electrónico
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={role === "admin" ? "admin@luminahome.com" : "tu@email.com"}
              className="mt-2 w-full rounded-xl border border-gray-light bg-cream px-4 py-3 text-sm outline-none transition-colors focus:border-wood"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-lumina-text">
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-2 w-full rounded-xl border border-gray-light bg-cream px-4 py-3 text-sm outline-none transition-colors focus:border-wood"
            />
          </div>

          <Button type="submit" className="w-full">
            Iniciar sesión
          </Button>
        </form>
      </div>
    </FadeIn>
  );
}
