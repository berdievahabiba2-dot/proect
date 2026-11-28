
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";

export default function RegisterForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const { data } = await api.post("/auth/register", {
        email,
        password,
        display_name: displayName,
      });

      sessionStorage.setItem("access_token", data.access_token);
      sessionStorage.setItem("refresh_token", data.refresh_token);

      router.push("/");
    } catch (err) {
      setError("Сабти ном иҷро нашуд! Маълумотро санҷ.");
    }
  };

  return (
    <section className="flex flex-[1_1_460px] items-center justify-center px-6 py-12">
      <div className="w-full max-w-[420px]">
        <h1 className="text-[28px] font-semibold">Create account</h1>
        <p className="mt-2 text-sm text-slate-600">
          Create your TaskFlow account.
        </p>

        <form onSubmit={handleRegister} className="mt-6 flex flex-col gap-4">
          <label className="label">
            Display name
            <input
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="input h-[46px] px-3.5"
              placeholder="Your name"
              required
            />
          </label>

          <label className="label">
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input h-[46px] px-3.5"
              placeholder="you@company.com"
              required
            />
          </label>

          <label className="label">
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input h-[46px] px-3.5"
              placeholder="Create password"
              required
            />
          </label>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <button type="submit" className="btn btn-primary h-12">
            Create account
          </button>
        </form>

        <p className="mt-5 text-sm text-slate-600">
          Already have an account?{" "}
          <Link href="/login" className="text-brand-600">
            Sign in
          </Link>
        </p>
      </div>
    </section>
  );
}
