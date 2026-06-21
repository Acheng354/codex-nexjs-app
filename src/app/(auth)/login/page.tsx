import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "เข้าสู่ระบบ",
};

export default function LoginPage() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-blue-600">
        ยินดีต้อนรับกลับ
      </p>
      <h1 className="mt-3 text-3xl font-semibold text-slate-950">
        เข้าสู่ระบบ
      </h1>
      <p className="mt-2 text-slate-600">
        กรอกอีเมลและรหัสผ่านเพื่อเข้าสู่ Dashboard
      </p>

      <LoginForm />

      <p className="mt-6 text-center text-sm text-slate-600">
        ยังไม่มีบัญชี?{" "}
        <Link
          href="/register"
          className="font-medium text-blue-600 hover:text-blue-700"
        >
          สมัครสมาชิก
        </Link>
      </p>
    </section>
  );
}
