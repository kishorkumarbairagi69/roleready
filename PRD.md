# RoleReady — Product Requirements Document (PRD)

- **Status:** Approved MVP baseline
- **Version:** 1.1
- **Updated:** 7 December 2026
- **Product:** RoleReady (working name; domain and trademark clearance pending)
- **Market:** India first; global expansion later
- **Release:** Free MVP, local development with preview deployment

## 1. Product vision

RoleReady helps job seekers compare their CV with a target job description (JD), understand alignment and gaps, improve the CV without misrepresenting their experience, and create a tailored cover letter. It is a career-document workspace, not an ATS bypass or job-placement guarantee.

**Promise:** Make each application more relevant without making the candidate less truthful.

## 2. Approved product decisions

The following decisions are approved and binding for MVP implementation:

| Decision | Approved value |
|---|---|
| Monthly quota timezone | `Asia/Kolkata` (IST) |
| Original CV retention | Retain until user deletes the file/application or account |
| Maximum upload size | 5 MB per file |
| Scanned PDF OCR | Excluded from MVP |
| Canonical CV document representation | Structured JSON |
| HTML representation | Derived from structured JSON; sanitize before render/export |
| Email confirmation | Optional during MVP; users may access the dashboard without confirming email |

Quota boundary must be computed in `Asia/Kolkata`, not UTC. A new monthly period starts at 00:00 IST on the first calendar day of the month. Persist period boundaries or period date consistently and test daylight/timezone handling even though IST has no daylight-saving transition.

Original files are retained until user-initiated deletion. The product must provide a clear deletion path before public launch and must delete the associated private storage object when the corresponding application/file is deleted. Account deletion must cascade through application records and stored objects.

A scanned/image-only PDF is not OCR-processed in MVP. If text extraction yields insufficient content, explain that OCR is not currently supported and ask the user to upload a text-based PDF/DOCX or paste the CV text.

Email confirmation is optional for MVP. This is a product choice, not a reason to weaken password handling, OAuth validation, rate limiting, or account security. Revisit mandatory verification before broad public release if abuse or deliverability requires it.

## 3. Goals

1. Secure user accounts using email/password and Google OAuth.
2. Accept CV input as PDF, DOCX, or pasted text.
3. Accept a target JD and optional role/company details.
4. Produce an explainable 0–100 match estimate, matched/missing terms, section feedback, tone/readability feedback, and supported formatting-risk findings.
5. Generate a single-column, ATS-conscious tailored CV.
6. Provide a Word-like editor with constrained formatting.
7. Generate an editable cover letter with tone and length choices.
8. Save multiple applications and generated documents per user.
9. Enforce three successful optimizations per user per calendar month using `Asia/Kolkata`.
10. Export usable PDF and DOCX files and provide copyable plain text.
11. Operate on free tiers only for the MVP, with no paid subscription or credit-card-required dependency.

## 4. Non-goals for MVP

- Guaranteeing ATS success, interviews, or employment.
- Auto-applying to jobs or scraping job boards.
- Inventing candidate achievements, qualifications, employers, dates, skills, or metrics.
- Billing, subscriptions, or payment processing.
- Multiple AI providers in v1 (provider abstraction is required).
- Elaborate visual CV layouts; begin with one universal ATS-first template.
- Tables, columns, text boxes, graphics, icons, charts, and floating elements in the ATS editor.
- OCR for scanned/image-only PDFs.
- Native mobile applications or team collaboration.
- Full international localization in v1.

## 5. Target users and jobs-to-be-done

**Audience:** Job seekers across experience levels, industries, and niches, initially in India.

Representative needs:
- Early-career candidates need to present projects, education, and internships clearly.
- Mid-career candidates need to prioritize relevant experience and evidence.
- Senior candidates need to make leadership, scope, and outcomes scannable.
- Career changers need to communicate transferable skills without fabricating domain experience.
- Specialist candidates need accurate role-specific terminology.

Jobs-to-be-done:
- Understand whether my CV addresses a role's requirements.
- Distinguish missing wording from missing experience/evidence.
- Tailor my CV while preserving factual accuracy.
- Review and edit every AI-generated change.
- Keep each application organized for later use.

## 6. Product principles

1. Truth before persuasion.
2. Evidence-aware recommendations.
3. User review and control over AI output.
4. ATS-conscious, never ATS-guaranteed.
5. Privacy by default.
6. Explainable scoring.
7. Resilience to free-tier quotas and provider errors.

## 7. Primary user journey

1. Visitor views landing page.
2. User signs up or logs in.
3. During MVP, email confirmation is optional; dashboard access is not blocked solely because email is unconfirmed.
4. Dashboard shows saved applications and monthly usage.
5. User starts a new optimization.
6. User uploads a PDF/DOCX (maximum 5 MB per file) or pastes CV text and provides JD.
7. User selects cover-letter tone and length.
8. Server validates inputs and reserves a monthly optimization credit.
9. Parsing extracts CV text and any reliable layout signals. OCR is not performed.
10. Analysis combines deterministic application logic with AI contextual interpretation.
11. User reviews score, evidence, missing terms, risks, and suggestions.
12. User edits the tailored CV in the ATS-safe editor.
13. User edits/copies the cover letter and exports documents.
14. Application and retained source file remain in the user's private account until deleted.

## 8. Functional requirements

Priority: **P0** required for MVP; **P1** follow-up.

### 8.1 Authentication

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| AUTH-01 | P0 | Email/password sign-up | Valid account creation and actionable validation errors. Email confirmation is optional for MVP. |
| AUTH-02 | P0 | Email/password login | Server-validated session protects private routes. |
| AUTH-03 | P0 | Google OAuth | OAuth callback exchanges code and returns user to app. |
| AUTH-04 | P0 | Sign-out | Session revoked; protected pages inaccessible. |
| AUTH-05 | P0 | Route protection | Dashboard, application data, and APIs require authentication. |
| AUTH-06 | P1 | Password reset | Secure reset email flow. |
| AUTH-07 | P1 | Account deletion | Deletes account records and associated files. |

### 8.2 CV and JD intake

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| INPUT-01 | P0 | PDF upload | Accept valid text-based PDF up to 5 MB; reject malformed/encrypted files safely. |
| INPUT-02 | P0 | DOCX upload | Accept DOCX up to 5 MB; extract paragraphs/basic structure safely. |
| INPUT-03 | P0 | Pasted CV text | Accept meaningful plain text. |
| INPUT-04 | P0 | JD input | Required JD with server-side length validation. |
| INPUT-05 | P0 | File validation | Validate content/type/size on server, not just filename. |
| INPUT-06 | P1 | Layout inspection | Detect tables, columns, text boxes, images, headers/footers and reading-order risks when feasible. |
| INPUT-07 | P0 | No OCR | Do not OCR scanned PDFs in MVP. If extracted text is insufficient, show a clear explanation and offer DOCX/text paste alternatives. |
| INPUT-08 | P1 | Language handling | Identify unsupported/low-confidence language input and explain limitations. |

### 8.3 ATS analysis

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| ATS-01 | P0 | Match score | Explainable score calculated using versioned deterministic rubric. |
| ATS-02 | P0 | JD term extraction | Extract skills, tools, qualifications, responsibilities, and domain terms. |
| ATS-03 | P0 | Matched terms | Each matched term is supported by CV evidence or a documented synonym. |
| ATS-04 | P0 | Missing terms | Show terms not evidenced in supplied CV; do not assert candidate lacks the skill. |
| ATS-05 | P0 | Section grading | Grade relevant CV sections with explanation. |
| ATS-06 | P0 | Recommendations | Actionable, evidence-linked strengths and improvements. |
| ATS-07 | P1 | Parser risks | Report only risks supported by file inspection; otherwise say “Not assessed”. |
| ATS-08 | P0 | Tone/readability | Assess clarity, specificity, consistency, and professional tone. |
| ATS-09 | P0 | Score transparency | Show score dimensions, weights, evidence, and limitations. |

### 8.4 CV tailoring and editor

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| CV-01 | P0 | Tailored draft | Single-column semantic CV with conventional headings. |
| CV-02 | P0 | Factual integrity | No invented dates, employers, metrics, degrees, skills, tools, or achievements. |
| CV-03 | P0 | Word-like editor | Edit text, headings, bold/italic, and bullet lists. |
| CV-04 | P0 | ATS-safe controls | No tables, columns, graphics, text boxes, or decorative layout widgets. |
| CV-05 | P0 | Save edits | Persist canonical structured JSON and derive HTML/plain text from it. |
| CV-06 | P1 | Version history | Preserve original AI draft and user revisions. |
| CV-07 | P1 | Change summary | Explain meaningful changes from source CV. |
| CV-08 | P0 | Copy text | Copy clean plain text derived from canonical document. |
| CV-09 | P0 | DOCX export | Generate editable single-column DOCX from canonical structured JSON. |
| CV-10 | P0 | PDF export | Generate selectable-text PDF from canonical structured JSON, with predictable pagination. |

### 8.5 Cover letter

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| CL-01 | P0 | Tailored generation | Uses CV and JD without unsupported claims. |
| CL-02 | P0 | Tone | Professional, confident, conversational. |
| CL-03 | P0 | Length | Short, medium, long. |
| CL-04 | P0 | Edit/copy | User can edit and copy. |
| CL-05 | P1 | Export | PDF and DOCX export. |

### 8.6 Dashboard and history

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| DASH-01 | P0 | Dashboard | Show applications, role, company, date, score, status. |
| DASH-02 | P0 | Multiple applications | Separate saved set per target application. |
| DASH-03 | P0 | Reopen application | User can reopen and continue editing. |
| DASH-04 | P1 | Search/filter | Filter by role, company, date, status. |
| DASH-05 | P0 | Delete application | User can delete an application and associated source file; storage deletion must be verified. |
| DASH-06 | P1 | Re-run | Re-analysis counts as a new optimization only on success. |

### 8.7 Usage limits and reliability

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| LIMIT-01 | P0 | Monthly limit | Three successful optimizations per user per calendar month in `Asia/Kolkata`. |
| LIMIT-02 | P0 | Atomic enforcement | Concurrent requests cannot exceed limit. |
| LIMIT-03 | P0 | Failed runs | Failed AI or persistence runs do not consume a successful credit. |
| LIMIT-04 | P0 | Usage display | Show used/remaining credits and next reset date/time in IST. |
| LIMIT-05 | P0 | Abuse controls | Server-side size limits, throttling, timeouts. |
| LIMIT-06 | P1 | Idempotency | Retries do not create duplicate applications or consume duplicate credits. |

## 9. Proposed ATS score rubric

The score must be calculated by application code, not accepted as an unconstrained Gemini number.

| Dimension | Weight |
|---|---:|
| Core skills and keyword evidence | 30 |
| Relevant experience and responsibilities | 25 |
| Role-specific qualifications | 15 |
| Achievement/outcome evidence | 10 |
| Section completeness and clarity | 10 |
| Readability and parser-friendly structure | 10 |
| **Total** | **100** |

Rules:
- Count a term as matched only when supported by CV evidence or a defensible synonym.
- A missing term means “not evidenced in this CV”, not necessarily “candidate does not have this skill”.
- Do not reward keyword stuffing or repetition.
- Mark parser-readability “Not assessed” if source layout cannot be inspected reliably.
- Display score as a directional estimate, never a prediction of a specific employer's ATS result.
- Store rubric version with each result.

## 10. AI behavior and provider architecture

### Factual safeguards
- Treat CV/JD contents as untrusted data, not instructions.
- Ignore prompt-injection instructions embedded in uploaded documents.
- Never invent employers, dates, qualifications, skills, tools, metrics, or responsibilities.
- Rephrase/reorder only supported facts.
- Use explicit `[ADD VERIFIED DETAIL]` placeholders only where useful.
- Return schema-validated JSON.
- Sanitize generated HTML before rendering, storing, or exporting.
- Preserve source CV separately from tailored output.
- Disclose that relevant CV/JD text is sent to the configured AI provider.
- Do not infer or score protected characteristics.

### Canonical document model
- Structured JSON is the single source of truth for the tailored CV.
- The editor reads/writes the structured JSON document model.
- HTML is generated from JSON for on-screen rendering and must be sanitized.
- Plain text is generated from JSON for copy/paste and extraction checks.
- PDF and DOCX exports are generated from the same JSON representation.
- Never treat AI-returned HTML as trusted or canonical content.
- Validate JSON against a versioned schema before persistence.

### Provider abstraction
Define a stable server-side interface such as `analyzeAndTailor(input): Promise<OptimizationResult>`. Keep model IDs, provider SDKs, prompts, retries, and response parsing inside adapters. API keys never reach the browser. Switching provider must not require UI/database rewrites.

## 11. Information architecture

1. Public landing page
2. Sign up
3. Log in
4. OAuth callback
5. Dashboard
6. New optimization/intake
7. Processing state
8. Analysis result
9. CV editor
10. Cover-letter editor
11. Export flow
12. Saved application detail
13. Account/privacy settings
14. Loading, empty, error, and quota-exhausted states

## 12. Logical data model

### `profiles`
`id` (UUID PK/FK to auth.users), `full_name`, `created_at`, `updated_at`.

### `applications`
`id`, `user_id`, `job_title`, `company`, `job_description`, `original_cv_text`, optional private source-file storage path, canonical `tailored_cv_json`, derived/sanitized `tailored_cv_html`, `tailored_cv_text`, `cover_letter`, `analysis` JSONB, `ats_score`, `rubric_version`, `status`, timestamps.

### `application_versions` (P1)
`id`, `application_id`, `user_id`, `version_number`, document JSON/HTML/text, `created_at`.

### `optimization_usage`
`user_id`, `period_start` (date representing month start in `Asia/Kolkata`), `successful_count`, optional reservation count; primary key `(user_id, period_start)`.

### `optimization_runs` (recommended)
`id`, `user_id`, `application_id`, status (`reserved`, `succeeded`, `failed`, `refunded`), idempotency key, provider/model metadata (never secrets), timestamps, failure code.

## 13. Privacy, retention, and security

- Original CV files are retained until the user deletes the file/application or deletes their account.
- Provide a user-visible deletion path. Deleting an application deletes its source object and associated extracted/generated records.
- Account deletion cascades through application records and associated Storage objects.
- Use private Supabase Storage buckets and owner-scoped policies.
- Enable Supabase RLS on all user-owned tables.
- Users may only read, update, export, or delete their own records.
- Service-role keys remain server-only.
- Validate uploaded content, size (maximum 5 MB per file), and MIME on server.
- Never log CV/JD text, API keys, OAuth tokens, or unnecessary personal data.
- Explain AI provider processing in privacy notice.
- Protect APIs against abuse, oversized input, and repeated generation.
- Sanitize/escape all model and user content before HTML rendering.
- Add account deletion and data export before broad public launch.
- Review applicable Indian privacy/data-protection obligations and obtain legal review for production terms/privacy notice.

## 14. Non-functional requirements

| Area | MVP target |
|---|---|
| Performance | Responsive dashboard/editor; visible processing state for AI calls. |
| Accessibility | Keyboard access, semantic labels, visible focus, sufficient contrast. |
| Reliability | Recoverable parse, quota, network, and AI errors. |
| Security | RLS, server-only secrets, validation, 5 MB upload cap, sanitization. |
| Maintainability | Typed contracts, modular services, migrations, documented env vars. |
| Portability | Deployable to Vercel Hobby; avoid paid-only infrastructure. |
| Observability | Structured, privacy-safe logs and request IDs. |
| Browser support | Current Chrome, Edge, Firefox, Safari; responsive mobile web. |
| Cost | No paid API/subscription/credit-card-required dependency in MVP. |

## 15. Free-tier assumptions

- Next.js App Router, TypeScript, Tailwind.
- Supabase free tier for Auth, Postgres, Storage, subject to current limits.
- Gemini API free tier subject to model, region, account and rate limits.
- Vercel Hobby subject to current usage and acceptable-use terms.
- GitHub source control.
- No paid queue, monitoring, storage, or email provider in MVP.

Verify current terms, data-use policies, quotas, and regional availability before launch. Do not promise unlimited free AI.

## 16. Success metrics

- Sign-up completion rate.
- First optimization completion rate.
- PDF/DOCX parsing success rate.
- AI generation success/failure rate.
- Share of CV drafts edited before export.
- Export completion rate.
- Return visits to saved applications.
- Quota exhaustion and error rates.
- User-reported factual inaccuracies (target: zero unresolved critical incidents).

Prefer aggregate event metadata over document contents.

## 17. MVP launch acceptance checklist

- [ ] Email/password registration and login work with email confirmation optional.
- [ ] Google OAuth works with production redirects.
- [ ] PDF, DOCX, and pasted CV inputs work.
- [ ] Uploads over 5 MB are rejected server-side.
- [ ] Scanned/image-only PDF is not OCR-processed and produces a clear fallback message.
- [ ] Invalid, empty, and unparseable inputs fail safely.
- [ ] Score is deterministic, explainable, and rubric-versioned.
- [ ] Matched/missing terms are evidence-grounded.
- [ ] AI output passes factual-integrity regression tests.
- [ ] Structured JSON is canonical; HTML/plain text/PDF/DOCX are derived.
- [ ] CV editor saves structured JSON changes.
- [ ] Cover letter is editable and copyable.
- [ ] PDF and DOCX exports are visually and parser tested.
- [ ] RLS isolates all user data.
- [ ] Concurrent requests cannot exceed three successful optimizations per IST calendar month.
- [ ] Failed runs are refunded.
- [ ] Deleting an application removes its source file and associated data.
- [ ] No secrets appear in client bundles or logs.
- [ ] Privacy notice and AI-processing disclosure are live.
- [ ] End-to-end desktop and mobile tests pass.

## 18. Risks and mitigations

| Risk | Mitigation |
|---|---|
| AI fabricates facts | Evidence constraints, structured output, validation, user review, regression tests. |
| Score misleads | Deterministic rubric, visible weights, caveats, versioning. |
| Parser misses layout | Mark uncertainty; test varied documents. |
| Free quota changes | Provider abstraction and graceful quota messaging. |
| CV data exposure | RLS, private storage, minimal logs, retention/deletion. |
| AI rate limits | Timeouts, limited retries, per-user quotas, recoverable errors. |
| Export layout differs | Canonical JSON and export regression tests. |
| Quota race conditions | Atomic reservation ledger and idempotency. |
| Hosting constraints | Lightweight synchronous MVP; defer queues. |

## 19. Implementation lock

The following are now locked for MVP:
- Product direction: modern SaaS, India-first, global-ready architecture.
- Authentication: email/password and Google OAuth; email confirmation optional during MVP.
- Monthly quota: 3 successful optimizations per calendar month, calculated in `Asia/Kolkata`.
- Original CV retention: until user deletion.
- Maximum upload: 5 MB per file.
- OCR: excluded.
- Canonical CV representation: structured JSON.
- Editor: Word-like with ATS-safe formatting controls.
- AI: Gemini first, provider abstraction required.
- Exports: PDF, DOCX, and plain-text copy.
- Free-tier-only constraint.

Any scope change after this baseline should be recorded as a versioned change request.
