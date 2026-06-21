import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "สมัครสมาชิก",
};

export default function RegisterPage() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-blue-600">
        สร้างบัญชีใหม่
      </p>
      <h1 className="mt-3 text-3xl font-semibold text-slate-950">
        สมัครสมาชิก
      </h1>
      <p className="mt-2 text-slate-600">
        เริ่มต้นใช้งาน Billing Dev ด้วยบัญชีของคุณ
      </p>

      <RegisterForm />

      <p className="mt-6 text-center text-sm text-slate-600">
        มีบัญชีแล้ว?{" "}
        <Link
          href="/login"
          className="font-medium text-blue-600 hover:text-blue-700"
        >
          เข้าสู่ระบบ
        </Link>
      </p>
    </section>
  );
}
