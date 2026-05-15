"use client";

import { FormEvent, useState } from "react";
import { Candy, Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";

const DEMO_PASSWORD = "sweet2026";

type AdminLoginProps = {
  onSuccess: () => void;
};

export function AdminLogin({ onSuccess }: AdminLoginProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (password === DEMO_PASSWORD) {
      sessionStorage.setItem("sweet-candy-admin", "true");
      onSuccess();
    } else {
      setError("Contraseña incorrecta. Prueba: sweet2026");
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-50 px-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl sm:p-10">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-100 text-brand-500">
            <Candy className="h-8 w-8" aria-hidden />
          </div>
          <h1 className="mt-4 text-2xl font-bold">Panel de administración</h1>
          <p className="mt-2 text-sm text-brand-muted">
            Acceso restringido para el equipo Sweet Candy
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label htmlFor="password" className="text-sm font-semibold">
              Contraseña
            </label>
            <div className="relative mt-2">
              <Lock
                className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-muted"
                aria-hidden
              />
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                className="w-full rounded-2xl border-2 border-brand-200 py-3 pl-12 pr-4 outline-none focus:border-brand-500"
                placeholder="Introduce la contraseña"
                autoComplete="current-password"
              />
            </div>
            {error && (
              <p className="mt-2 text-sm text-red-600" role="alert">
                {error}
              </p>
            )}
          </div>
          <Button type="submit" className="w-full" size="lg">
            Entrar
          </Button>
          <p className="text-center text-xs text-brand-muted">
            Demo: contraseña <code className="rounded bg-brand-100 px-1">sweet2026</code>
          </p>
        </form>
      </div>
    </div>
  );
}
