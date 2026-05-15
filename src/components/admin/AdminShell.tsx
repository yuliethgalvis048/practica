"use client";

import { useEffect, useState } from "react";
import { AdminLogin } from "./AdminLogin";
import { AdminSidebar } from "./AdminSidebar";

type AdminShellProps = {
  children: React.ReactNode;
  title: string;
};

export function AdminShell({ children, title }: AdminShellProps) {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    setAuthenticated(sessionStorage.getItem("sweet-candy-admin") === "true");
  }, []);

  function handleLogout() {
    sessionStorage.removeItem("sweet-candy-admin");
    setAuthenticated(false);
  }

  if (authenticated === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-50">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-200 border-t-brand-500" />
      </div>
    );
  }

  if (!authenticated) {
    return <AdminLogin onSuccess={() => setAuthenticated(true)} />;
  }

  return (
    <div className="flex min-h-screen bg-brand-50">
      <AdminSidebar onLogout={handleLogout} />
      <main className="flex-1 overflow-auto">
        <header className="border-b border-brand-200 bg-white px-6 py-5 sm:px-8">
          <h1 className="text-2xl font-bold">{title}</h1>
        </header>
        <div className="p-6 sm:p-8">{children}</div>
      </main>
    </div>
  );
}
