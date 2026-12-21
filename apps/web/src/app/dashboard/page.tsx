"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { api, clearAccessToken } from "@/lib/axios";
import { BRAND_ASSETS } from "@/lib/brand-assets";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {
      // Clear local session even if backend session was already invalidated
    } finally {
      clearAccessToken();
      toast.success("Logout berhasil");
      router.push("/");
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 p-8">
      <header className="max-w-4xl mx-auto flex justify-between items-center mb-8">
        <div className="flex items-center gap-4">
          <Image
            src={BRAND_ASSETS.wordmarkBlue.src}
            alt={BRAND_ASSETS.wordmarkBlue.alt}
            width={140}
            height={70}
            className="h-9 w-auto object-contain"
          />
          <h1 className="text-2xl font-bold text-zinc-900">Dashboard</h1>
        </div>
        <Button onClick={() => void handleLogout()} variant="destructive">
          Logout
        </Button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <div className="p-6 bg-white rounded-lg shadow border border-zinc-200">
          <h2 className="text-xl font-semibold mb-2">Manajemen User (CRUD)</h2>
          <p className="text-zinc-500 mb-4">
            Lihat standar blueprint tabel dan integrasi API NestJS.
          </p>
          <Link href="/dashboard/users">
            <Button className="w-full">Buka Modul User</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
