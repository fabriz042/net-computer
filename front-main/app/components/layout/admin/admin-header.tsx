import Link from "next/link";
import AuthActions from "@/app/components/layout/public/auth-actions";

export default function AdminHeader() {
  return (
    <header className="
      flex min-h-[54px] items-center justify-between gap-4 px-4 sm:px-7
      bg-white
    ">
      <Link
        className="
          flex shrink-0 items-center gap-2
          text-[#111827] no-underline
        "
        href="/admin"
        aria-label="Net Computer, panel de administración"
      >
        <span className="text-base font-bold tracking-tight">
          NET COMPUTER
        </span>
        <span className="
          px-2 py-[5px]
          text-xs font-bold uppercase leading-none text-white
          rounded bg-[#111827]
        ">
          Admin panel
        </span>
      </Link>

      <AuthActions inAdmin />
    </header>
  );
}
