import Link from "next/link";
import { auth } from "@/auth";

export default async function Home() {
  const session = await auth();

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <section className="w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
        <div className="grid gap-0 md:grid-cols-[1.15fr_0.85fr]">
          <div className="bg-slate-950 p-10 text-white sm:p-14">
            <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm text-slate-200">
              Billing Dev
            </span>
            <h1 className="mt-8 max-w-xl text-4xl font-semibold leading-tight sm:text-5xl">
              จัดการงาน Billing ให้ชัดเจนตั้งแต่วันแรก
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-slate-300">
              ระบบเริ่มต้นสำหรับจัดการข้อมูล Billing พร้อมบัญชีผู้ใช้และพื้นที่ส่วนตัว
              ที่ป้องกันด้วยการเข้าสู่ระบบ
            </p>
          </div>

          <div className="flex flex-col justify-center p-10 sm:p-14">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-blue-600">
              เริ่มต้นใช้งาน
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900">
              {session?.user
                ? `ยินดีต้อนรับ ${session.user.name ?? session.user.email}`
                : "เข้าสู่ระบบหรือสร้างบัญชีใหม่"}
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              {session?.user
                ? "บัญชีของคุณพร้อมใช้งานแล้ว ไปยัง Dashboard เพื่อเริ่มจัดการข้อมูล"
                : "ข้อมูลบัญชีจะถูกจัดเก็บใน SQLite และรหัสผ่านจะถูกเข้ารหัสก่อนบันทึกเสมอ"}
            </p>

            <div className="mt-8 flex flex-col gap-3">
              {session?.user ? (
                <Link
                  href="/dashboard"
                  className="rounded-xl bg-blue-600 px-5 py-3 text-center font-medium text-white hover:bg-blue-700"
                >
                  ไปที่ Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="rounded-xl bg-blue-600 px-5 py-3 text-center font-medium text-white hover:bg-blue-700"
                  >
                    เข้าสู่ระบบ
                  </Link>
                  <Link
                    href="/register"
                    className="rounded-xl border border-slate-300 px-5 py-3 text-center font-medium text-slate-700 hover:bg-slate-50"
                  >
                    สมัครสมาชิก
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
