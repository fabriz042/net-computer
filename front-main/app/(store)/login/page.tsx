"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import AuthDialog from "@/app/components/auth/auth-dialog";

export default function LoginPage() {
  const router = useRouter();
  return <>
    <main className="mx-auto w-full max-w-4xl px-4 py-8"><Link href="/">Volver a la tienda</Link></main>
    <AuthDialog open onClose={() => router.push("/")} />
  </>;
}
