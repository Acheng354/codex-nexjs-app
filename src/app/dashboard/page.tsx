import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { LogoutButton } from "@/components/auth/logout-button";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link href="/" className="text-lg font-semibold text-slate-950">
              Billing Dev
            </Link>
            <p className="mt-1 text-sm text-slate-500">
              เข้าสู่ระบบในชื่อ {session.user.email}
            </p>
          </div>
          <LogoutButton />
        </header>

        <section className="mt-8">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-blue-600">
            Dashboard
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-slate-950">
            สวัสดี {session.user.name ?? "สมาชิก"}
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-8 text-slate-600">
            ระบบสมาชิกพร้อมใช้งานแล้ว พื้นที่นี้ถูกป้องกันและจะแสดงเฉพาะผู้ที่เข้าสู่ระบบเท่านั้น
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              ["บัญชีลูกค้า", "0 รายการ"],
              ["ใบแจ้งหนี้", "0 รายการ"],
              ["ยอดค้างชำระ", "฿0.00"],
            ].map(([label, value]) => (
              <article
                key={label}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <p className="text-sm font-medium text-slate-500">{label}</p>
                <p className="mt-3 text-3xl font-semibold text-slate-950">
                  {value}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
