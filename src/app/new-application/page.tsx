
"use client";

import { useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Check,
  FileText,
  FileUp,
  Info,
  Link2,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";

type CvMode = "upload" | "paste";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export default function NewApplicationPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [cvMode, setCvMode] = useState<CvMode>("upload");
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvText, setCvText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [roleTitle, setRoleTitle] = useState("");
  const [company, setCompany] = useState("");
  const [tone, setTone] = useState("Professional");
  const [length, setLength] = useState("Medium");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  function validateFile(file: File) {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError("Please upload a PDF or DOCX file.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("Your file exceeds the 5 MB upload limit.");
      return;
    }

    setCvFile(file);
    setError("");
    setMessage("");
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (file) {
      validateFile(file);
    }

    event.target.value = "";
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files?.[0];

    if (file) {
      validateFile(file);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (cvMode === "upload" && !cvFile) {
      setError("Please upload your CV before continuing.");
      return;
    }

    if (cvMode === "paste" && !cvText.trim()) {
      setError("Please paste your CV text before continuing.");
      return;
    }

    if (!jobDescription.trim()) {
      setError("Please add the job description.");
      return;
    }

    if (!privacyAccepted) {
      setError("Please review and accept the AI processing disclosure.");
      return;
    }

    setMessage(
      "Your information has passed the frontend checks. CV processing and AI analysis will be connected in the next development stage."
    );
  }

  return (
    <main className="min-h-screen bg-canvas text-ink">

      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-line bg-white">
        <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between px-5 sm:px-8">

          <Link href="/dashboard" className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl bg-ink text-white">
              <FileText size={19} />
            </span>
            <span className="text-lg font-semibold tracking-tight">
              RoleReady<span className="text-cobalt">.</span>
            </span>
          </Link>

          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#5B6473] hover:text-ink"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">Back to dashboard</span>
            <span className="sm:hidden">Back</span>
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-[1200px] px-5 py-8 sm:px-8 sm:py-11">

        {/* Page heading */}
        <div className="mb-9">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-cobalt">
            <Sparkles size={14} />
            New optimization
          </div>

          <h1 className="text-3xl font-semibold tracking-[-0.05em] sm:text-[38px]">
            Let's build your next application.
          </h1>

          <p className="mt-3 max-w-[620px] text-sm leading-6 text-[#5B6473]">
            Add your CV and the job description. We'll help you understand
            where your experience aligns with the role.
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="grid items-start gap-6 lg:grid-cols-[1fr_1fr]">

            {/* LEFT: CV */}
            <section className="rounded-2xl border border-line bg-white p-5 sm:p-7">

              <div className="mb-6 flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-cobalt-tint text-cobalt">
                  <FileText size={19} />
                </span>

                <div>
                  <h2 className="text-base font-semibold">Your CV</h2>
                  <p className="mt-1 text-xs leading-5 text-[#858D99]">
                    Provide the experience and skills you want to present.
                  </p>
                </div>
              </div>

              {/* CV mode selector */}
              <div className="mb-5 grid grid-cols-2 rounded-xl bg-[#F1F2F4] p-1">
                <button
                  type="button"
                  onClick={() => {
                    setCvMode("upload");
                    setError("");
                  }}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    cvMode === "upload"
                      ? "bg-white text-ink shadow-sm"
                      : "text-[#5B6473]"
                  }`}
                >
                  Upload CV
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCvMode("paste");
                    setError("");
                  }}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    cvMode === "paste"
                      ? "bg-white text-ink shadow-sm"
                      : "text-[#5B6473]"
                  }`}
                >
                  Paste text
                </button>
              </div>

              {cvMode === "upload" ? (
                <>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={handleFileChange}
                    className="hidden"
                  />

                  {!cvFile ? (
                    <div
                      onDragOver={(event) => {
                        event.preventDefault();
                        setIsDragging(true);
                      }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={handleDrop}
                      className={`flex min-h-[245px] flex-col items-center justify-center rounded-xl border-2 border-dashed px-5 py-8 text-center transition ${
                        isDragging
                          ? "border-cobalt bg-cobalt-tint"
                          : "border-[#D5D9E1] bg-[#FAFAFA]"
                      }`}
                    >
                      <span className="mb-4 flex size-12 items-center justify-center rounded-xl bg-cobalt-tint text-cobalt">
                        <FileUp size={22} />
                      </span>

                      <h3 className="text-sm font-semibold">
                        Drop your CV here
                      </h3>

                      <p className="mt-2 text-xs text-[#858D99]">
                        or browse files from your device
                      </p>

                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-white px-4 text-xs font-semibold text-ink transition hover:bg-slate-50"
                      >
                        <Upload size={15} />
                        Browse files
                      </button>

                      <p className="mt-5 text-[11px] text-[#858D99]">
                        PDF or DOCX · Maximum 5 MB
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-[#B9DED6] bg-[#E8F5F2] p-4">
                      <div className="flex items-center gap-3">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white text-teal">
                          <FileText size={19} />
                        </span>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-ink">
                            {cvFile.name}
                          </p>
                          <p className="mt-1 text-xs text-[#5B6473]">
                            {(cvFile.size / (1024 * 1024)).toFixed(2)} MB · Ready for validation
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setCvFile(null)}
                          aria-label="Remove CV"
                          className="flex size-9 items-center justify-center rounded-lg text-[#5B6473] hover:bg-white hover:text-red-600"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>

                      <div className="mt-4 flex items-center gap-2 text-xs font-medium text-teal">
                        <Check size={15} />
                        File selected
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div>
                  <label
                    htmlFor="cvText"
                    className="mb-2 block text-sm font-medium"
                  >
                    Paste your CV content
                  </label>

                  <textarea
                    id="cvText"
                    value={cvText}
                    onChange={(event) => setCvText(event.target.value)}
                    placeholder="Paste your professional summary, experience, skills, education and achievements..."
                    rows={11}
                    className="w-full resize-y rounded-xl border border-line bg-white p-4 text-sm leading-6 outline-none placeholder:text-[#9CA3AF] focus:border-cobalt focus:ring-4 focus:ring-cobalt/10"
                  />

                  <p className="mt-2 text-xs text-[#858D99]">
                    Keep your CV content complete and accurate.
                  </p>
                </div>
              )}

              <div className="mt-5 flex items-start gap-2 rounded-lg bg-[#F6F7F9] p-3">
                <Info size={15} className="mt-0.5 shrink-0 text-[#858D99]" />
                <p className="text-[11px] leading-5 text-[#5B6473]">
                  Scanned documents without selectable text may not be readable.
                  OCR is not supported in this MVP.
                </p>
              </div>
            </section>

            {/* RIGHT: JOB DETAILS */}
            <section className="rounded-2xl border border-line bg-white p-5 sm:p-7">

              <div className="mb-6 flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal-tint text-teal">
                  <BriefcaseBusiness size={19} />
                </span>

                <div>
                  <h2 className="text-base font-semibold">Target role</h2>
                  <p className="mt-1 text-xs leading-5 text-[#858D99]">
                    Tell us about the opportunity you're targeting.
                  </p>
                </div>
              </div>

              <div className="space-y-5">

                <div>
                  <label
                    htmlFor="roleTitle"
                    className="mb-2 block text-sm font-medium"
                  >
                    Job title
                  </label>

                  <input
                    id="roleTitle"
                    type="text"
                    value={roleTitle}
                    onChange={(event) => setRoleTitle(event.target.value)}
                    placeholder="e.g. Product Designer"
                    className="h-11 w-full rounded-xl border border-line px-3.5 text-sm outline-none transition placeholder:text-[#9CA3AF] focus:border-cobalt focus:ring-4 focus:ring-cobalt/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="mb-2 block text-sm font-medium"
                  >
                    Company name <span className="font-normal text-[#858D99]">(optional)</span>
                  </label>

                  <input
                    id="company"
                    type="text"
                    value={company}
                    onChange={(event) => setCompany(event.target.value)}
                    placeholder="e.g. Company name"
                    className="h-11 w-full rounded-xl border border-line px-3.5 text-sm outline-none transition placeholder:text-[#9CA3AF] focus:border-cobalt focus:ring-4 focus:ring-cobalt/10"
                  />
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <label
                      htmlFor="jobDescription"
                      className="text-sm font-medium"
                    >
                      Job description
                    </label>
                    <span className="text-[11px] font-medium text-[#B42318]">
                      Required
                    </span>
                  </div>

                  <textarea
                    id="jobDescription"
                    value={jobDescription}
                    onChange={(event) => setJobDescription(event.target.value)}
                    placeholder="Paste the complete job description here, including responsibilities, required skills and qualifications..."
                    rows={9}
                    className="w-full resize-y rounded-xl border border-line p-4 text-sm leading-6 outline-none transition placeholder:text-[#9CA3AF] focus:border-cobalt focus:ring-4 focus:ring-cobalt/10"
                  />

                  <p className="mt-2 text-xs text-[#858D99]">
                    Include the responsibilities and qualifications for better analysis.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Cover letter preferences */}
          <section className="mt-6 rounded-2xl border border-line bg-white p-5 sm:p-7">
            <div className="mb-5">
              <h2 className="text-base font-semibold">Cover letter preferences</h2>
              <p className="mt-1 text-xs text-[#858D99]">
                Choose how you want your cover letter to sound.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">

              <div>
                <label className="mb-3 block text-sm font-medium">
                  Writing tone
                </label>

                <div className="flex flex-wrap gap-2">
                  {["Professional", "Confident", "Conversational"].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTone(item)}
                      className={`rounded-lg border px-3 py-2.5 text-xs font-medium transition ${
                        tone === item
                          ? "border-cobalt bg-cobalt-tint text-cobalt"
                          : "border-line bg-white text-[#5B6473] hover:bg-slate-50"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-3 block text-sm font-medium">
                  Letter length
                </label>

                <div className="flex flex-wrap gap-2">
                  {["Short", "Medium", "Long"].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setLength(item)}
                      className={`rounded-lg border px-4 py-2.5 text-xs font-medium transition ${
                        length === item
                          ? "border-cobalt bg-cobalt-tint text-cobalt"
                          : "border-line bg-white text-[#5B6473] hover:bg-slate-50"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Privacy disclosure */}
          <section className="mt-6 rounded-2xl border border-[#DCE3F4] bg-[#F5F7FC] p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <ShieldCheck size={20} className="mt-0.5 shrink-0 text-teal" />

              <div>
                <h2 className="text-sm font-semibold">
                  Your documents and privacy
                </h2>

                <p className="mt-2 text-xs leading-6 text-[#5B6473]">
                  To provide AI-powered analysis and suggestions, your CV and
                  job description may be processed by our configured AI
                  provider. Your suggestions should be based on your supplied
                  information. Never add experience, skills or achievements
                  you do not have.
                </p>

                <label className="mt-4 flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={privacyAccepted}
                    onChange={(event) => setPrivacyAccepted(event.target.checked)}
                    className="mt-0.5 size-4 shrink-0 accent-[#3157E8]"
                  />

                  <span className="text-xs leading-5 text-[#374151]">
                    I understand that my CV and job description will be
                    processed by the configured AI provider to provide this service.
                  </span>
                </label>
              </div>
            </div>
          </section>

          {/* Error and feedback */}
          {error && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-[#F3C5C0] bg-[#FEF0EE] px-4 py-3 text-sm text-[#B42318]"
            >
              {error}
            </div>
          )}

          {message && (
            <div
              role="status"
              className="mt-5 rounded-xl border border-[#B9DED6] bg-[#E8F5F2] px-4 py-3 text-sm leading-6 text-teal"
            >
              {message}
            </div>
          )}

          {/* Submit */}
          <div className="mt-7 flex flex-col-reverse gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2 text-xs text-[#858D99]">
              <Link2 size={14} />
              Your information stays editable before analysis.
            </p>

            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-cobalt px-6 text-sm font-semibold text-white transition hover:bg-cobalt-hover"
            >
              Analyze my application
              <ArrowRight size={17} />
            </button>
          </div>
        </form>

        <footer className="mt-10 border-t border-line py-6 text-center text-[11px] text-[#858D99]">
          RoleReady · Clarity over claims. Evidence over guesswork.
        </footer>
      </div>
    </main>
  );
}
