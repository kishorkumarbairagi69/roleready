import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileText,
  ScanSearch,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Add your CV",
    description: "Start with the experience and skills you already have.",
    icon: FileText,
  },
  {
    number: "02",
    title: "Understand your fit",
    description: "Compare your evidence against the role's requirements.",
    icon: ScanSearch,
  },
  {
    number: "03",
    title: "Make it role-ready",
    description: "Improve clarity and relevance without inventing experience.",
    icon: Sparkles,
  },
];

const principles = [
  "Your experience stays yours",
  "Suggestions grounded in your CV",
  "You review every change",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <header className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-5 py-6 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="RoleReady home">
          <span className="flex size-9 items-center justify-center rounded-xl bg-ink text-white">
            <FileText size={19} strokeWidth={2.2} />
          </span>
          <span className="text-[19px] font-semibold tracking-[-0.7px] text-ink">
            RoleReady<span className="text-cobalt">.</span>
          </span>
        </Link>

        <nav className="flex items-center gap-3">
          <Link
            href="#how-it-works"
            className="hidden rounded-lg px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-white hover:text-ink sm:inline-flex"
          >
            How it works
          </Link>
          <Link
            href="/sign-in"
            className="rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-slate-300"
          >
            Sign in
          </Link>
          <Link
            href="/sign-up"
            className="inline-flex items-center gap-2 rounded-lg bg-cobalt px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-cobalt-hover"
          >
            Get started <ArrowUpRight size={16} />
          </Link>
        </nav>
      </header>

      <section className="mx-auto grid w-full max-w-[1200px] items-center gap-14 px-5 pb-24 pt-16 sm:px-8 md:grid-cols-[1.05fr_0.95fr] md:gap-10 md:pb-32 md:pt-24">
        <div className="max-w-[610px]">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#dfe5ff] bg-cobalt-tint px-3 py-1.5 text-xs font-semibold tracking-wide text-cobalt">
            <Sparkles size={14} />
            A more thoughtful way to apply
          </div>

          <h1 className="text-[clamp(2.8rem,6vw,5rem)] font-semibold leading-[1.04] tracking-[-0.065em] text-ink">
            Your experience.
            <br />
            <span className="text-cobalt">The right story.</span>
          </h1>

          <p className="mt-7 max-w-[510px] text-base leading-8 text-secondary sm:text-lg">
            Make every application more relevant. Understand how your CV
            matches a role, find the gaps, and build a stronger application
            without losing your authentic experience.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/sign-up"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-cobalt px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-cobalt-hover"
            >
              Build my application <ArrowRight size={17} />
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex h-12 items-center rounded-xl border border-line bg-white px-5 text-sm font-semibold text-ink transition hover:bg-slate-50"
            >
              See how it works
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap gap-x-5 gap-y-3">
            {["Evidence-led feedback", "You stay in control"].map((item) => (
              <span key={item} className="flex items-center gap-2 text-xs font-medium text-secondary">
                <Check size={15} className="text-teal" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[490px]">
          <div className="absolute -right-10 -top-10 size-48 rounded-full bg-[#e5eaff] blur-3xl" />
          <div className="absolute -bottom-12 -left-8 size-48 rounded-full bg-[#dff1ed] blur-3xl" />

          <div className="relative rounded-[22px] border border-line bg-white p-5 shadow-[0_24px_80px_-35px_rgba(17,24,39,0.25)] sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-tertiary">
                  Role fit overview
                </p>
                <h2 className="mt-2 text-lg font-semibold tracking-tight text-ink">
                  Product Designer
                </h2>
                <p className="mt-1 text-xs text-secondary">Illustrative preview</p>
              </div>
              <span className="rounded-lg bg-teal-tint px-2.5 py-1.5 text-xs font-semibold text-teal">
                Evidence review
              </span>
            </div>

            <div className="flex items-center gap-5 py-6">
              <div className="relative flex size-[112px] shrink-0 items-center justify-center rounded-full" style={{ background: "conic-gradient(#0f766e 0deg 252deg, #e8edf0 252deg 360deg)" }}>
                <div className="flex size-[88px] flex-col items-center justify-center rounded-full bg-white">
                  <span className="text-[30px] font-semibold leading-none tracking-tight text-ink">70</span>
                  <span className="mt-1 text-[10px] font-medium text-secondary">Illustrative</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">A clearer picture of your fit</p>
                <p className="mt-1.5 text-xs leading-5 text-secondary">
                  See which requirements have supporting evidence and which need your review.
                </p>
              </div>
            </div>

            <div className="space-y-4 border-t border-line pt-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-ink">Evidence breakdown</span>
                <span className="text-[10px] text-tertiary">Example only</span>
              </div>
              {[
                { label: "Relevant skills", value: "Strong evidence", width: "82%", color: "bg-teal" },
                { label: "Role experience", value: "Some evidence", width: "62%", color: "bg-cobalt" },
                { label: "Achievements", value: "Needs review", width: "38%", color: "bg-amber-500" },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-slate-700">{item.label}</span>
                    <span className="text-[11px] text-secondary">{item.value}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full rounded-full ${item.color}`} style={{ width: item.width }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#f6f7f9] p-3.5">
              <ShieldCheck size={17} className="mt-0.5 shrink-0 text-teal" />
              <p className="text-[11px] leading-5 text-secondary">
                Suggestions are grounded in your source material. You review and approve every change.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="border-y border-line bg-white">
        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8">
          <div className="max-w-[560px]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cobalt">
              A focused process
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.045em] text-ink sm:text-4xl">
              From your CV to a stronger application.
            </h2>
            <p className="mt-4 text-sm leading-7 text-secondary">
              A practical workflow that keeps your experience, decisions, and voice at the centre.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <article key={step.number} className="rounded-2xl border border-line bg-white p-6 transition hover:border-slate-300">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-widest text-tertiary">{step.number}</span>
                    <span className="flex size-10 items-center justify-center rounded-xl bg-cobalt-tint text-cobalt">
                      <Icon size={19} />
                    </span>
                  </div>
                  <h3 className="mt-7 text-lg font-semibold tracking-tight text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-secondary">{step.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-[1200px] flex-col gap-10 px-5 py-16 sm:px-8 md:flex-row md:items-center md:justify-between md:py-20">
        <div className="max-w-[520px]">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">Built around trust</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-ink sm:text-3xl">
            Your story should be stronger, never less authentic.
          </h2>
        </div>
        <ul className="space-y-3">
          {principles.map((principle) => (
            <li key={principle} className="flex items-center gap-3 text-sm font-medium text-slate-700">
              <span className="flex size-6 items-center justify-center rounded-full bg-teal-tint text-teal">
                <Check size={14} />
              </span>
              {principle}
            </li>
          ))}
        </ul>
      </section>

      <footer className="border-t border-line bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-5 py-7 text-xs text-tertiary sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© {new Date().getFullYear()} RoleReady. Built for more thoughtful applications.</span>
          <span>Clarity over claims. Evidence over guesswork.</span>
        </div>
      </footer>
    </main>
  );
}
