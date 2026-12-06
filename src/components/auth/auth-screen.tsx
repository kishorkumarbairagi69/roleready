"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Eye,
  EyeOff,
  FileText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

type AuthScreenProps = {
  mode: "sign-in" | "sign-up";
};

export default function AuthScreen({ mode }: AuthScreenProps) {
  const isSignUp = mode === "sign-up";
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      "Your form is ready. Account authentication will be connected in the next development stage."
    );
  }

  return (
    <main className="min-h-screen bg-canvas p-4 sm:p-8">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-[1120px] overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_24px_80px_-40px_rgba(17,24,39,0.22)] sm:min-h-[calc(100vh-4rem)] lg:grid-cols-2">
        {/* Form panel */}
        <section className="flex flex-col justify-center px-5 py-10 sm:px-12 lg:px-14">
          <Link href="/" className="mb-12 inline-flex w-fit items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl bg-ink text-white">
              <FileText size={19} />
            </span>
            <span className="text-xl font-semibold tracking-tight text-ink">
              RoleReady<span className="text-cobalt">.</span>
            </span>
          </Link>

          <div className="mx-auto w-full max-w-[390px]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cobalt">
              {isSignUp ? "Start with confidence" : "Welcome back"}
            </p>

            <h1 className="mt-3 text-3xl font-semibold tracking-[-0.045em] text-ink">
              {isSignUp ? "Create your account" : "Sign in to RoleReady"}
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#5B6473]">
              {isSignUp
                ? "Create your workspace and start building stronger, more relevant applications."
                : "Continue working on your CV and role-specific applications."}
            </p>

            <button
              type="button"
              onClick={() =>
                setMessage("Google sign-in will be connected when authentication is configured.")
              }
              className="mt-8 flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-line bg-white text-sm font-semibold text-ink transition hover:bg-slate-50"
            >
              <span className="text-lg font-bold text-[#4285F4]">G</span>
              Continue with Google
            </button>

            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-line" />
              <span className="text-xs font-medium text-[#858D99]">
                OR CONTINUE WITH EMAIL
              </span>
              <div className="h-px flex-1 bg-line" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {isSignUp && (
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-ink">
                    Full name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    required
                    className="h-12 w-full rounded-xl border border-line bg-white px-4 text-sm text-ink outline-none transition placeholder:text-[#9CA3AF] focus:border-cobalt focus:ring-4 focus:ring-cobalt/10"
                  />
                </div>
              )}

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  className="h-12 w-full rounded-xl border border-line bg-white px-4 text-sm text-ink outline-none transition placeholder:text-[#9CA3AF] focus:border-cobalt focus:ring-4 focus:ring-cobalt/10"
                />
              </div>

              <div>
                <label htmlFor="password" className="mb-2 block text-sm font-medium text-ink">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete={isSignUp ? "new-password" : "current-password"}
                    placeholder="Enter your password"
                    required
                    className="h-12 w-full rounded-xl border border-line bg-white px-4 pr-12 text-sm text-ink outline-none transition placeholder:text-[#9CA3AF] focus:border-cobalt focus:ring-4 focus:ring-cobalt/10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-[#858D99] hover:text-ink"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {!isSignUp && (
                <div className="flex justify-end">
                  <span className="text-xs text-[#858D99]">
                    Forgot password? Password recovery will be available soon.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-cobalt text-sm font-semibold text-white transition hover:bg-cobalt-hover"
              >
                {isSignUp ? "Create account" : "Sign in"}
                <ArrowRight size={17} />
              </button>

              {message && (
                <p
                  role="status"
                  className="rounded-lg border border-[#dfe5ff] bg-cobalt-tint p-3 text-xs leading-5 text-[#2446C7]"
                >
                  {message}
                </p>
              )}
            </form>

            {isSignUp && (
              <p className="mt-5 text-xs leading-5 text-[#858D99]">
                Email confirmation, when enabled, will not by itself block access
                to your workspace.
              </p>
            )}

            <p className="mt-8 text-center text-sm text-[#5B6473]">
              {isSignUp ? "Already have an account?" : "New to RoleReady?"}{" "}
              <Link
                href={isSignUp ? "/sign-in" : "/sign-up"}
                className="font-semibold text-cobalt hover:text-cobalt-hover"
              >
                {isSignUp ? "Sign in" : "Create an account"}
              </Link>
            </p>

            <div className="mt-10 flex items-center justify-center gap-2 text-xs text-[#858D99]">
              <ShieldCheck size={15} />
              Your experience stays yours.
            </div>
          </div>
        </section>

        {/* Brand panel: desktop only */}
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-ink p-12 text-white lg:flex">
          <div className="absolute -right-32 -top-24 size-96 rounded-full border border-white/10" />
          <div className="absolute -right-16 -top-8 size-64 rounded-full border border-white/10" />
          <div className="absolute -bottom-40 -left-32 size-[420px] rounded-full bg-cobalt/20 blur-3xl" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200">
              <Sparkles size={14} className="text-[#9FB1FF]" />
              A more thoughtful way to apply
            </span>
          </div>

          <div className="relative max-w-[390px]">
            <h2 className="text-[42px] font-semibold leading-[1.12] tracking-[-0.055em]">
              Make your experience
              <span className="text-[#9FB1FF]"> count.</span>
            </h2>

            <p className="mt-6 text-sm leading-7 text-slate-300">
              Understand your fit, identify the evidence that matters, and
              create applications that reflect the work you have actually done.
            </p>

            <div className="mt-10 space-y-5">
              {[
                "Understand role requirements",
                "Improve your CV with evidence",
                "Review every change before using it",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="flex size-6 items-center justify-center rounded-full bg-teal/20 text-[#75D6C6]">
                    <ShieldCheck size={14} />
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <p className="relative text-xs text-slate-400">
            Clarity over claims. Evidence over guesswork.
          </p>
        </aside>
      </div>
    </main>
  );
}
