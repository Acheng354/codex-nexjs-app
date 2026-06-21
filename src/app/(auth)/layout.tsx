import Link from "next/link";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-8 inline-flex text-sm font-medium text-slate-600 hover:text-slate-950"
        >
          ← กลับหน้าแรก
        </Link>
        {children}
      </div>
    </main>
  );
}
