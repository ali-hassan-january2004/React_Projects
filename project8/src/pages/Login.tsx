import { useState } from "react";
import type { FormEvent } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

interface LocationState {
  from?: { pathname: string };
}

export default function Login() {
  const { user, login, isLoading, error } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = (location.state as LocationState | null)?.from?.pathname ?? "/";

  const [username, setUsername] = useState("emilys");
  const [password, setPassword] = useState("emilyspass");

  if (user) return <Navigate to={redirectTo} replace />;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const ok = await login(username, password);
    if (ok) navigate(redirectTo, { replace: true });
  }

  const input =
    "w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 outline-none transition focus:border-emerald-700 focus:bg-white focus:ring-4 focus:ring-emerald-900/10";

  return (
    <section className="mx-auto grid max-w-4xl overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-xl shadow-stone-900/[0.04] md:grid-cols-[0.9fr_1.1fr]">
      <div className="relative hidden overflow-hidden bg-emerald-950 p-10 text-white md:flex md:flex-col md:justify-between">
        <div className="absolute -bottom-16 -right-20 h-72 w-72 rounded-full border-[36px] border-emerald-900/80" />
        <div className="relative">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-lg font-bold">
            C
          </span>
          <p className="mt-10 text-xs font-bold uppercase tracking-[0.18em] text-emerald-200">
            Welcome back
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight">
            Good things are just around the corner.
          </h1>
          <p className="mt-4 text-sm leading-6 text-emerald-100/70">
            Sign in to continue to your bag and finish checking out.
          </p>
        </div>
        <p className="relative text-xs text-emerald-100/60">
          CartCraft · Thoughtful finds for everyday living
        </p>
      </div>

      <div className="p-6 sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
          Your account
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-stone-950">
          Sign in
        </h1>
        <p className="mt-2 text-sm leading-6 text-stone-500">
          Use your demo account to continue. The details are filled in for you.
        </p>

      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        <label className="block text-sm font-medium">
          Username
          <input
            className={`${input} mt-2`}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            autoComplete="username"
          />
        </label>
        <label className="block text-sm font-medium">
          Password
          <input
            type="password"
            className={`${input} mt-2`}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
        </label>

        {error && (
          <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-xl bg-emerald-950 px-4 py-3.5 font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-wait disabled:opacity-60"
        >
          {isLoading ? "Signing you in…" : "Sign in"}
        </button>
      </form>
      </div>
    </section>
  );
}
