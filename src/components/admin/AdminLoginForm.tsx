"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff, Lock, ArrowLeft } from "lucide-react";

export function AdminLoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Sign in failed. Please check your credentials.");
        setLoading(false);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FBF8F3] px-4 py-10">
      <div className="w-full max-w-[420px] rounded-[28px] border border-[#E5D8C8] bg-[#FFFDF9] p-7 sm:p-9 shadow-[0_20px_54px_rgba(58,11,22,0.1)]">
        <div className="flex flex-col items-center text-center">
          <Image
            src="/sites/sm/images/sm-jewellers-logo.png"
            alt="S.M. Jewellers"
            width={160}
            height={64}
            className="h-14 w-auto object-contain"
          />
          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#E6D3A7] bg-[#FBF8F3] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B8882D]">
            <Lock className="h-3 w-3" />
            <span>Showroom Admin</span>
          </div>
          <h1 className="mt-3 font-fraunces text-[26px] font-semibold text-[#3A0B16]">
            Owner Sign In
          </h1>
          <p className="mt-1 text-[13px] text-[#6B5B4E]">
            Manage today&apos;s gold rates, gallery pieces, chit plans, and showroom details.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-username"
              className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-[#3A0B16] mb-1.5"
            >
              Username
            </label>
            <input
              id="admin-username"
              type="text"
              required
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-xl border border-[#E5D8C8] bg-white px-4 py-2.5 text-[14px] text-[#241916] outline-none focus:border-[#C69B3A]"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-[#3A0B16] mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPass ? "text" : "password"}
                required
                autoComplete="current-password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-[#E5D8C8] bg-white px-4 py-2.5 pr-11 text-[14px] text-[#241916] outline-none focus:border-[#C69B3A]"
              />
              <button
                type="button"
                onClick={() => setShowPass((s) => !s)}
                aria-label={showPass ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B5B4E] hover:text-[#3A0B16] cursor-pointer"
              >
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-[12.5px] font-medium text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#3A0B16] py-3 text-[14px] font-semibold text-[#F2DE9A] shadow-md transition hover:bg-[#26060E] disabled:opacity-60 cursor-pointer"
          >
            {loading ? "Signing in..." : "Sign In to Admin Panel"}
          </button>
        </form>

        <p className="mt-5 rounded-xl bg-[#F4ECE0]/75 px-3.5 py-2.5 text-center text-[11.5px] text-[#6B5B4E] leading-relaxed">
          Configure <code className="font-mono text-[#3A0B16]">ADMIN_USERNAME</code> and{" "}
          <code className="font-mono text-[#3A0B16]">ADMIN_PASSWORD</code> in{" "}
          <code className="font-mono text-[#3A0B16]">.env.local</code> before going live.
        </p>

        <div className="mt-5 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#6B5B4E] hover:text-[#3A0B16] transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to S.M. Jewellers</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
