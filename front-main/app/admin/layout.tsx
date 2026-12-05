"use client";

import { useEffect, useState, type ReactNode } from "react";
import { getSession } from "@/app/modules/users/session/services/session.service";
import AdminHeader from "@/app/components/layout/admin/admin-header";
import AdminSidebar from "@/app/components/layout/admin/admin-sidebar";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    void getSession().then((user) => {
      if (user.roleCode === "ROLE_ADMIN") setAllowed(true);
      else window.location.replace("/");
    }).catch(() => window.location.replace("/login?redirect=/admin"));
  }, []);
  if (!allowed) return <main className="p-6 text-sm">Verificando acceso...</main>;
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <AdminHeader />
      <div className="flex flex-1 flex-col md:flex-row">
        <AdminSidebar />
        <main className="
          min-w-0 flex-1 p-4 sm:p-6 lg:p-7
          bg-[#f7f9fc]
        ">
          {children}
        </main>
      </div>
    </div>
  );
}
