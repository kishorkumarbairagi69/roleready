
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  ChevronDown,
  CircleHelp,
  FileText,
  LayoutDashboard,
  Plus,
  Settings2,
  ShieldCheck,
  Sparkles,
  Upload,
} from "lucide-react";

const navigation = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "My CV", icon: FileText, active: false },
  { label: "Applications", icon: BriefcaseBusiness, active: false },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-canvas text-ink lg:h-screen lg:overflow-hidden">
      <div className="flex min-h-screen lg:h-screen">

        {/* SIDEBAR */}
        <aside className="hidden h-screen w-[260px] shrink-0 flex-col border-r border-line bg-white px-5 py-6 lg:sticky lg:top-0 lg:flex">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 px-2">
            <span className="flex size-9 items-center justify-center rounded-xl bg-ink text-white">
              <FileText size={19} />
            </span>
            <span className="text-xl font-semibold tracking-tight">
              RoleReady<span className="text-cobalt">.</span>
            </span>
          </Link>

          {/* Workspace navigation */}
          <div className="mt-12">
            <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#858D99]">
              Workspace
            </p>

            <nav className="space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium ${
                      item.active
                        ? "bg-cobalt-tint text-cobalt"
                        : "text-[#5B6473] hover:bg-slate-50"
                    }`}
                  >
                    <Icon size={18} strokeWidth={1.9} />
                    {item.label}
                  </div>
                );
              })}
            </nav>
          </div>

          {/* Bottom sidebar area */}
          <div className="mt-auto">

            {/* Utility navigation */}
            <div className="space-y-1 pb-5">
              <div className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-[#5B6473] hover:bg-slate-50">
                <CircleHelp size={18} />
                Help and support
              </div>

              <div className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-[#5B6473] hover:bg-slate-50">
                <Settings2 size={18} />
                Settings
              </div>
            </div>

            {/* Account profile */}
            <div className="border-t border-line pt-5">
              <div className="flex items-center gap-3 rounded-xl px-2 py-2">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-cobalt-tint text-xs font-semibold text-cobalt">
                  U
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">
                    Your account
                  </p>
                  <p className="text-xs text-[#858D99]">
                    Free workspace
                  </p>
                </div>

                <ChevronDown size={16} className="text-[#858D99]" />
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <section className="min-w-0 flex-1 lg:h-screen lg:overflow-y-auto">

          {/* Top bar */}
          <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-line bg-white px-5 sm:px-8 lg:px-10">

            <div className="flex items-center gap-2 lg:hidden">
              <span className="flex size-8 items-center justify-center rounded-lg bg-ink text-white">
                <FileText size={17} />
              </span>
              <span className="font-semibold">
                RoleReady<span className="text-cobalt">.</span>
              </span>
            </div>

            <div className="hidden text-sm text-[#858D99] lg:block">
              Workspace /{" "}
              <span className="font-medium text-ink">Overview</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden text-xs text-[#858D99] sm:inline">
                Your career workspace
              </span>
              <div className="flex size-9 items-center justify-center rounded-full border border-line text-xs font-semibold">
                U
              </div>
            </div>
          </header>

          {/* Dashboard content */}
          <div className="mx-auto max-w-[1120px] px-5 py-7 sm:px-8 lg:px-10">

            {/* Welcome section */}
            <section className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-medium text-[#5B6473]">
                  Your workspace
                </p>

                <h1 className="mt-2 text-3xl font-semibold tracking-[-0.045em] sm:text-[36px]">
                  Welcome to RoleReady.
                </h1>

                <p className="mt-3 max-w-[540px] text-sm leading-6 text-[#5B6473]">
                  Your next opportunity deserves a thoughtful application.
                  Start with your CV and the role you want.
                </p>
              </div>

              <Link
                href="/new-application"
                className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-cobalt px-5 text-sm font-semibold text-white transition hover:bg-cobalt-hover"
              >
                <Plus size={18} />
                New optimization
                <ArrowUpRight size={16} />
              </Link>
            </section>

            {/* Monthly usage */}
            <section className="mt-7 flex flex-col gap-4 rounded-2xl border border-line bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">

              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-cobalt-tint text-cobalt">
                  <Sparkles size={19} />
                </span>

                <div>
                  <h2 className="text-sm font-semibold">
                    Monthly optimization usage
                  </h2>
                  <p className="mt-1 text-xs leading-5 text-[#858D99]">
                    Your free monthly allowance resets on the first day of each month.
                  </p>
                </div>
              </div>

              <div className="w-full sm:max-w-[250px]">
                <div className="mb-2 flex justify-between text-xs">
                  <span className="font-medium text-[#5B6473]">
                    Usage this month
                  </span>
                  <span className="font-semibold tabular-nums">
                    0 of 3 used
                  </span>
                </div>

                <div className="flex gap-1.5" aria-label="0 of 3 optimizations used">
                  <span className="h-2 flex-1 rounded-full bg-[#E8EBF0]" />
                  <span className="h-2 flex-1 rounded-full bg-[#E8EBF0]" />
                  <span className="h-2 flex-1 rounded-full bg-[#E8EBF0]" />
                </div>
              </div>
            </section>

            {/* Recent applications */}
            <section className="mt-8">

              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold tracking-tight">
                    Recent applications
                  </h2>
                  <p className="mt-1 text-xs text-[#858D99]">
                    Your role-specific CV work in one place.
                  </p>
                </div>

                <span className="rounded-lg border border-line bg-white px-3 py-2 text-xs font-medium text-[#858D99]">
                  All applications
                </span>
              </div>

              {/* Empty state */}
              <div className="mt-5 flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#D5D9E1] bg-white px-6 py-8 text-center">

                {/* Abstract document illustration */}
                <div className="relative mb-6 flex h-[100px] w-[140px] items-center justify-center">
                  <div className="absolute left-3 top-5 h-[75px] w-[62px] rotate-[-10deg] rounded-xl border border-[#DCE3F4] bg-[#F5F7FC]" />

                  <div className="absolute right-3 top-3 h-[80px] w-[65px] rotate-[8deg] rounded-xl border border-[#DCE3F4] bg-[#EEF2FF]" />

                  <div className="relative flex h-[90px] w-[72px] flex-col items-center rounded-xl border border-[#D9E0F0] bg-white p-3 shadow-lg">
                    <div className="mb-3 flex size-7 items-center justify-center rounded-lg bg-cobalt-tint text-cobalt">
                      <FileText size={16} />
                    </div>

                    <span className="mb-1 h-1 w-10 rounded-full bg-[#DCE2EE]" />
                    <span className="mb-1 h-1 w-8 rounded-full bg-[#E8EBF1]" />
                    <span className="h-1 w-9 rounded-full bg-[#E8EBF1]" />

                    <span className="absolute -bottom-2 -right-3 flex size-8 items-center justify-center rounded-full border-4 border-white bg-teal text-white">
                      <Plus size={13} />
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-semibold tracking-[-0.035em]">
                  Your next application starts here.
                </h3>

                <p className="mt-3 max-w-[390px] text-sm leading-6 text-[#5B6473]">
                  Add a CV and a job description to see where your experience aligns.
                </p>

                <Link
                  href="/new-application"
                  className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-cobalt px-5 text-sm font-semibold text-white transition hover:bg-cobalt-hover"
                >
                  <Upload size={16} />
                  Create your first application
                  <ArrowRight size={16} />
                </Link>

                <div className="mt-5 flex items-center gap-2 text-[11px] text-[#858D99]">
                  <ShieldCheck size={14} className="text-teal" />
                  Your experience stays yours. You review every change.
                </div>
              </div>
            </section>

            {/* Footer */}
            <footer className="mt-6 flex flex-col gap-2 border-t border-line py-5 text-[11px] text-[#858D99] sm:flex-row sm:items-center sm:justify-between">
              <span>
                RoleReady · Clarity over claims. Evidence over guesswork.
              </span>
              <span>
                3 optimizations per calendar month · Asia/Kolkata
              </span>
            </footer>
          </div>
        </section>
      </div>
    </main>
  );
}
