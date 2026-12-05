"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FiLogOut, FiUser } from "react-icons/fi";
import Button from "@/app/components/ui/button";
import AuthDialog from "@/app/components/auth/auth-dialog";
import { getSession, logout, type SessionUser } from "@/app/modules/users/session/services/session.service";

export default function AuthActions({ inAdmin = false }: { inAdmin?: boolean }) {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [logoutError, setLogoutError] = useState(false);
  const [user, setUser] = useState<SessionUser | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    void getSession().then(setUser).catch((error: unknown) => {
      if (!(error instanceof Error && error.message === "No active session")) console.error("Failed to retrieve session", error);
      setUser(null);
    });
  }, []);
  useEffect(() => {
    if (!isMenuOpen) return;
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setIsMenuOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isMenuOpen]);

  if (!user) return <>
    <Button type="button" size="wide" onClick={() => setIsLoginOpen(true)}>Ingresar</Button>
    <AuthDialog open={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
  </>;

  return <div ref={menuRef} className="relative">
    <button
      type="button"
      aria-label="Opciones de usuario"
      aria-expanded={isMenuOpen}
      aria-controls="user-menu"
      onClick={() => setIsMenuOpen((open) => !open)}
      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center text-[#344054] rounded-lg border border-[#d5deea] bg-white transition hover:bg-slate-50"
    >
      <FiUser aria-hidden="true" className="h-4 w-4" />
    </button>
    {isMenuOpen && <div id="user-menu" className="absolute right-0 z-40 mt-2 w-48 overflow-hidden rounded-lg border border-[#e0e6ef] bg-white py-1 text-sm shadow-lg">
      <p className="m-0 truncate border-b border-[#e0e6ef] px-4 py-2 font-medium text-[#344054]">{user.name}</p>
      {inAdmin ? <Link href="/" onClick={() => setIsMenuOpen(false)} className="block px-4 py-2 text-[#344054] no-underline hover:bg-slate-50">Ir a la tienda</Link> : user.roleCode === "ROLE_ADMIN" && <Link href="/admin" onClick={() => setIsMenuOpen(false)} className="block px-4 py-2 text-[#344054] no-underline hover:bg-slate-50">Administración</Link>}
      <button type="button" onClick={() => { setLogoutError(false); void logout().then(() => window.location.replace("/")).catch(() => setLogoutError(true)); }} className="flex w-full cursor-pointer items-center gap-2 px-4 py-2 text-left text-[#344054] transition hover:bg-slate-50">
        <FiLogOut aria-hidden="true" className="h-4 w-4" /> Cerrar sesión
      </button>
      {logoutError && <p role="alert" className="m-0 px-4 py-2 text-xs text-red-700">No se pudo cerrar sesión. Inténtalo de nuevo.</p>}
    </div>}
  </div>;
}
