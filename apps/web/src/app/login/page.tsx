"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { api, setAccessToken } from "@/lib/axios";
import { BRAND_ASSETS } from "@/lib/brand-assets";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post<{ access_token: string }>("/auth/login", {
        email,
        password,
      });
      setAccessToken(res.data.access_token);
      toast.success("Login berhasil");
      router.push("/dashboard");
    } catch {
      toast.error("Email atau password tidak valid");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-background px-6 py-12">
      <div className="w-full max-w-md rounded-2xl border border-brand-line bg-white p-8 shadow-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <Link href="/" aria-label="Kembali ke beranda StackPlus Studio">
            <Image
              src={BRAND_ASSETS.wordmarkBlue.src}
              alt={BRAND_ASSETS.wordmarkBlue.alt}
              width={180}
              height={90}
              priority
              className="h-12 w-auto object-contain"
            />
          </Link>
          <p className="mt-3 text-sm text-brand-ink">
            Masuk untuk mengakses dashboard
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-brand-ink-dark"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-brand-line bg-white px-4 py-2.5 text-sm text-brand-ink-dark focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
              placeholder="nama@domain.com"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-medium text-brand-ink-dark"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-brand-line bg-white px-4 py-2.5 text-sm text-brand-ink-dark focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
              placeholder="Minimal 6 karakter"
            />
          </div>

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Memproses..." : "Masuk"}
          </Button>
        </form>
      </div>
    </main>
  );
}
