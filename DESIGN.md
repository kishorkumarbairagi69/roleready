# RoleReady --- Visual Design System & Experience Specification

**Version:** 2.0\
**Status:** Proposed visual refresh --- approved product requirements
unchanged\
**Updated:** 7 December 2026\
**Companion:** `PRD.md`\
**Tagline:** Your experience. Their requirements. One stronger
application.

------------------------------------------------------------------------

## 1. Design vision

RoleReady should feel like a premium career workspace: confident,
editorial, precise, and reassuring. It is not a generic AI chatbot,
job-board clone, or brightly coloured productivity template. The visual
identity should communicate that a candidate's experience is valuable
and every recommendation is grounded in evidence.

### Visual concept: a career command centre

Use a warm, paper-like workspace framed by a deep-ink navigation shell
and a distinctive cobalt accent. Pair editorial typography and generous
whitespace with compact, data-rich analysis components. The result
should feel human and crafted without sacrificing clarity.

**Three visual pillars** 1. **Editorial confidence:** purposeful
typography, clear hierarchy, strong alignment, document-first layouts.
2. **Evidence-led intelligence:** visually distinguish source evidence,
suggestions, gaps, and uncertainty. 3. **Calm momentum:** one clear next
action per screen; restrained motion; no pressure or gamification.

**Avoid:** generic AI gradients, glassmorphism, neon glows, floating
blobs, dashboard-card overload, oversized score circles, excessive
pills/shadows, decorative elements competing with the CV, and any
implication of guaranteed ATS success.

## 2. Brand identity

### Brand character

  -----------------------------------------------------------------------
  Attribute                           Direction
  ----------------------------------- -----------------------------------
  Personality                         Assured, helpful, intelligent,
                                      grounded

  Energy                              Focused and optimistic, never
                                      frantic

  Language                            Plain English, specific, respectful

  Visual tone                         Editorial SaaS with a refined
                                      productivity-workspace feel

  Promise                             Help candidates understand role fit
                                      and present their real experience
                                      clearly
  -----------------------------------------------------------------------

### Logo and mark

Create a compact geometric mark based on two aligned page/cursor forms
or a subtle monogram **R**. It must work at 24 px, in monochrome, and
without a gradient. Pair it with a medium/semi-bold sans-serif wordmark.

-   Full mark + wordmark in public header and desktop app shell.
-   Mark alone in compact/mobile navigation and favicon.
-   Avoid robot, sparkle, brain, target, or generic AI circuit symbols.
-   Never place the product logo in exported CV content.

### Colour system

The palette uses a dark ink foundation, warm neutral canvas, and cobalt
as the signature action colour. Teal and amber are reserved for semantic
feedback.

  -----------------------------------------------------------------------
  Token                   Hex                     Use
  ----------------------- ----------------------- -----------------------
  `brand.ink`             `#111827`               Navigation, hero text,
                                                  strong headings

  `brand.ink-soft`        `#1F2937`               Secondary dark surfaces

  `brand.cobalt`          `#3157E8`               Primary CTA, active
                                                  controls, links

  `brand.cobalt-hover`    `#2446C7`               Hover/pressed

  `brand.cobalt-tint`     `#EEF2FF`               Selected rows, soft
                                                  callouts

  `brand.teal`            `#0F766E`               Evidence-backed
                                                  positive states

  `brand.teal-tint`       `#E8F5F2`               Positive soft surface

  `brand.amber`           `#A16207`               Caution and
                                                  review-required states

  `brand.amber-tint`      `#FFF7E6`               Caution soft surface

  `brand.red`             `#B42318`               Errors and destructive
                                                  actions

  `brand.red-tint`        `#FEF0EE`               Error soft surface

  `canvas`                `#F6F5F2`               Main app background

  `surface`               `#FFFFFF`               Cards, editor, menus

  `surface-subtle`        `#F1F2F4`               Secondary panels and
                                                  input backgrounds

  `line`                  `#E5E7EB`               Borders and separators

  `text-primary`          `#171B26`               Main body and headings

  `text-secondary`        `#5B6473`               Supporting copy

  `text-tertiary`         `#858D99`               Metadata and
                                                  placeholders
  -----------------------------------------------------------------------

**Colour rules:** Cobalt is for action, not decoration. Teal means
evidence-backed alignment, not guaranteed success. Amber means
review/uncertainty, not that the candidate lacks a skill. Red is
reserved for real errors and destructive actions. Pair semantic colour
with a label or icon and verify WCAG 2.2 AA contrast.

### Typography

Use **Inter** as the preferred UI family when reliably available, with a
system sans-serif fallback. A restrained editorial serif accent may be
used in the public landing hero only; never in the editor or exported
CV. Use tabular numerals for scores, counts, quota, and dates.

  Style            Desktop      Mobile Weight / line height
  ------------ ----------- ----------- ----------------------
  Display        56--64 px   40--44 px 600 / 1.02
  H1             36--40 px   30--34 px 650 / 1.12
  H2             26--30 px   23--26 px 600 / 1.2
  H3             19--22 px   18--20 px 600 / 1.3
  Body large     17--18 px   16--17 px 400 / 1.6
  Body           14--16 px   14--16 px 400 / 1.55
  Label          12--13 px   12--13 px 550 / 1.4
  Metadata       11--12 px   11--12 px 450 / 1.4

Keep paragraphs to approximately 60--75 characters per line.

### Shape, borders, elevation

-   4 px base spacing unit.
-   Main content max width: 1200 px; wide workspace max: 1440 px.
-   Page gutters: 32 px desktop, 24 px tablet, 16--20 px mobile.
-   Controls: 8--10 px radius; cards: 14 px; feature panels: 20 px;
    dialogs: 18 px.
-   Use 1 px neutral borders as the default separation method.
-   Shadows are soft and rare: menus, dialogs, and at most one elevated
    hero panel.
-   Do not put every section inside a card; use whitespace and dividers.

## 3. Layout system

### Application frame

Authenticated pages use a consistent shell: - **Desktop:** 240 px left
navigation rail, flexible content, optional 320 px contextual rail in
analysis/editor. - **Tablet:** compact 72 px icon rail or collapsible
navigation. - **Mobile:** top app bar and bottom navigation for Home,
Applications, New, Settings.

The app should feel like a focused workspace, not a website with a
dashboard bolted on.

### Navigation

Desktop rail: - Brand at top. - Overview and Applications links. -
Prominent `New optimization` action. - Settings and Help near the
bottom. - Usage summary anchored low: `X of 3 used` plus IST reset
date. - Active item uses a cobalt-tinted background and narrow leading
indicator.

Mobile: - Compact top bar with logo and account menu. - Bottom
navigation with four destinations. - New action may be emphasized but
must remain clearly labeled and accessible.

### Grid

Use a 12-column responsive grid for marketing and dashboard layouts.
Prefer simple 8/4 or 9/3 splits for authenticated content.

  Context        Layout
  -------------- ------------------------------------------------------
  Dashboard      Main content + optional narrow usage/context rail
  Intake         Single centered column, max 880 px
  Analysis       8-column report + 4-column evidence rail
  CV editor      Flexible document canvas + 300--340 px analysis rail
  Cover letter   Wide editor + compact guidance rail
  Settings       760 px single column

Keep primary actions predictable: top-right on desktop, full-width or
sticky bottom on mobile where appropriate.

## 4. Signature UI patterns

### Document-first

The CV must read as a real document: white page, subtle edge, restrained
shadow, realistic page proportions, generous margins, and clear
typographic hierarchy. Keep editor controls outside the document
content. Do not use gradients behind the page. Editor styling must never
leak into PDF/DOCX exports.

### Evidence before score

The estimated match score is a summary, not the analysis itself. Use a
compact score panel with: - Numeric score and explicit label:
**Estimated ATS match**. - Short interpretation. - Action to inspect the
rubric. - Clear note that it is an estimate based on the supplied CV and
job description.

Prefer a horizontal segmented bar or restrained ring with adjacent
explanation. Avoid oversized circular gauges.

### Evidence states

  -----------------------------------------------------------------------
  State                   Label                   Visual
  ----------------------- ----------------------- -----------------------
  Supported match         Evidence found          Teal marker + pale teal
                                                  surface

  Missing from source     Not found in supplied   Neutral grey
                          CV                      

  Human verification      Potentially relevant    Amber outline/surface
  needed                  --- verify before       
                          adding                  

  Parser uncertainty      Not assessed            Neutral dashed
                                                  treatment

  Formatting issue        Formatting risk         Amber/red by severity
                          detected                
  -----------------------------------------------------------------------

Never describe an absent keyword as proof the candidate lacks a skill.

### Feedback and status

Inline validation sits beside its field. Toasts confirm transient
actions. Persistent statuses (save, quota, parser warning) remain
visible in context. Use skeletons only when dimensions are known. Avoid
unexplained spinners during long analysis.

## 5. Screen-by-screen direction

### Landing page

**Goal:** communicate value in five seconds and establish trust.

1.  Minimal header on warm canvas: logo, Product/How it works, Log in,
    cobalt CTA.
2.  Two-column hero: strong editorial headline and copy on left; layered
    product preview on right.
3.  Headline: **"Make your experience make sense for the role."**
4.  Copy: "See where your CV aligns, understand what's missing, and
    build a clearer application --- without inventing experience."
5.  Primary CTA `Optimize my CV`; secondary link `See how it works`.
6.  Trust strip: `Evidence-led suggestions` · `ATS-aware formatting` ·
    `Your files stay yours`.
7.  Product preview showing analysis beside a clean CV page; mark it
    illustrative and never show a fake score as real.
8.  Four-step workflow: Analyze → Understand → Tailor → Export.
9.  Privacy/trust section, FAQ, and footer.

Use open whitespace, large type, one restrained cobalt graphic accent,
and the product preview as proof. Avoid full-bleed gradient backgrounds.

### Authentication

-   On wide desktop, split screen: focused form on one side, short
    brand/value panel on the other.
-   On mobile, show only the form and compact logo.
-   White form surface on warm canvas; labels above fields.
-   Google sign-in is secondary, separated by a divider.
-   Email confirmation is optional in MVP; do not block dashboard access
    solely because an email is unconfirmed.
-   Show a non-blocking reminder if confirmation is configured.
-   Use plain-language errors near the relevant action.

### Dashboard

Hierarchy: - Welcome line and compact account context. - Large
`New optimization` action. - Usage as a compact horizontal panel, not a
dominant KPI. - Recent applications in a clean, generously spaced list.

Application row: role title first; company/date secondary; estimated
match as compact number + label; understated status; secondary actions
on hover/focus.

Empty state: - Headline: "Your next application starts here." - Copy:
"Add a CV and a job description to see where your experience aligns." -
CTA: `Create your first application`. - Use a simple abstract document
illustration, not a stock character.

### New optimization / intake

Use a centered form with a clear numbered flow; avoid a wizard unless
the viewport requires it.

1.  Target role and optional company.
2.  CV source: drag/drop upload and paste-text alternative.
3.  Job description.
4.  Cover-letter preferences.
5.  Privacy and usage note.
6.  `Analyze & optimize my CV`.

Upload area: dashed neutral border, document icon,
`PDF or DOCX · Maximum 5 MB per file`, selected filename/size/parse
state, remove/replace action. Keep paste text equally discoverable.

Validate 5 MB on client and server. OCR is excluded. If extracted text
is insufficient, show: "This PDF appears to contain little or no
selectable text. OCR isn't available yet. Upload a text-based PDF or
DOCX, or paste your CV text." Preserve inputs after recoverable errors.
If both file and pasted text are supplied, state which source will be
used.

### Processing

Quiet progress panel with four named stages: 1. Reading your CV 2.
Comparing with the role 3. Preparing your documents 4. Saving your
application

Show active step and short explanation. Do not invent percentage
progress or exact completion time. On failure, explain data preservation
and whether a credit was consumed.

### Analysis report

Top section: role/company/date, Estimated ATS match panel, one-sentence
interpretation, `Open tailored CV`.

Below: two-column report. Main column contains strengths, gaps, section
feedback, parser/formatting assessment. Side rail contains matched
terms, missing terms, and items requiring verification.

Use headings and dividers instead of a wall of cards. Matched terms link
to CV evidence where possible. Missing terms use
`Not found in supplied CV`. Suggested additions use
`Potentially relevant — verify before adding`. Parser risk may be
`Not assessed`.

### CV editor

Workspace: - Header: role/company, save status, version/history
affordance when available, export menu. - Toolbar: paragraph style,
bold, italic, bullets, undo, redo. - Center: white document page on
neutral workspace. - Right rail: compact analysis and writing
suggestions, collapsible. - Give the editor the largest share of
available width.

Use clear selection/focus states. Toolbar controls need tooltips and
keyboard shortcuts where supported. Autosave is always visible:
`Saving…`, `Saved`, `Couldn't save`. Preserve local edits after network
failure and offer retry/save fallback.

ATS-first formatting allowed: candidate name H1; conventional section
headings H2; role/project headings H3; paragraphs and simple lists;
sparing bold/italic; visible text URLs.

Disallowed: tables, columns, text boxes, floating elements, images,
logos, icons, charts, decorative sidebars, complex backgrounds, unusual
fonts, and essential contact details in headers/footers.

**Canonical document rule:** versioned structured JSON is the source of
truth. The editor reads/writes that JSON model. HTML is derived and
sanitized. Plain text, PDF, and DOCX exports derive from the same JSON
so content cannot drift.

### Cover-letter editor

Match the CV editor's language but use a simpler writing canvas. Put
tone/length controls in a compact top row. Keep the letter central and
distraction-free. Highlight unresolved placeholders. Include Copy and
Export. Show `AI-generated draft — review before applying`.

### Applications history

Search and filters at top. Clean list/table hybrid with role, company,
updated date, estimated match, and status. On mobile, convert rows into
stacked cards. Separate delete from open. Distinguish empty history from
no search results.

### Account and privacy

Clear sections: Profile, Sign-in, Data and privacy. Explain original CV
retention until user deletion. Provide deletion controls with explicit
confirmation and clear consequences. Explain AI-provider processing
directly; do not bury retention details in legal copy.

### Quota exhausted

Calm, factual state; no paywall treatment. Copy: "You've used all 3
optimizations for this month." Show next reset date/time in Asia/Kolkata
(IST). Existing applications remain readable, editable, and exportable.
Do not imply payment is required for the free MVP.

## 6. Component styling

  -----------------------------------------------------------------------
  Component                           Appearance and behaviour
  ----------------------------------- -----------------------------------
  `AppShell`                          Warm canvas, ink navigation,
                                      consistent gutters

  `BrandMark`                         Geometric mark; monochrome-safe

  `AppHeader`                         Minimal surface, thin bottom
                                      divider

  `PrimaryButton`                     Cobalt fill, white label, 8--10 px
                                      radius, strong focus ring

  `SecondaryButton`                   White/canvas fill, neutral border,
                                      ink label

  `TextInput` / `TextArea`            White surface, 1 px line, 10 px
                                      radius, visible label/focus ring

  `FileDropzone`                      Dashed border, neutral icon, 5 MB
                                      limit and paste alternative

  `UsageMeter`                        Compact horizontal meter,
                                      `X of 3 used`, IST reset date

  `ApplicationRow`                    Role-first hierarchy, border-bottom
                                      separation, keyboard-accessible
                                      actions

  `MatchScore`                        Compact segmented bar or restrained
                                      ring + explanation

  `EvidenceTag`                       Semantic label + icon; never colour
                                      alone

  `SectionFeedback`                   Finding, evidence, concise next
                                      action

  `ProcessingStepper`                 Four named stages with
                                      active/completed states

  `EditorToolbar`                     Neutral grouped controls and
                                      accessible tooltips

  `CVPage`                            White paper surface, subtle edge,
                                      realistic proportions

  `AnalysisRail`                      Quiet secondary surface,
                                      collapsible on small screens

  `SaveStatus`                        Persistent text status

  `ExportMenu`                        PDF, DOCX, copy text; clear
                                      loading/disabled states

  `EmptyState`                        Short headline, one explanation,
                                      one primary action

  `ErrorNotice`                       What happened, data preservation,
                                      next action, credit impact

  `ConfirmDialog`                     Clear consequence, explicit cancel
                                      and destructive action
  -----------------------------------------------------------------------

All interactive components require default, hover, focus-visible,
pressed, disabled, loading, and validation states as applicable.

## 7. Interaction and motion

Make the next action obvious without turning every element into a CTA.
Use progressive disclosure for secondary analysis and advanced editor
controls. Preserve entered data after validation/network errors. Confirm
destructive actions and explain what is deleted.

-   Standard transition: 140--180 ms.
-   Use ease-out for entering and ease-in for leaving.
-   Animate only meaningful state changes.
-   Avoid score count-up, parallax, looping decoration, and animated
    gradients.
-   Respect `prefers-reduced-motion`.

## 8. Responsive behaviour

  -----------------------------------------------------------------------
  Breakpoint                          Behaviour
  ----------------------------------- -----------------------------------
  `>= 1280 px`                        Full navigation rail; report/editor
                                      may show right rail

  `1024–1279 px`                      Narrower rail, reduced gutters,
                                      compact right rail

  `768–1023 px`                       Collapsible/icon navigation; stack
                                      secondary analysis

  `< 768 px`                          Single column, top app bar + bottom
                                      navigation, no side-by-side CV/JD

  `< 420 px`                          Compact type/spacing, full-width
                                      primary actions, scrollable toolbar
                                      groups
  -----------------------------------------------------------------------

Mobile requirements: touch targets at least 44 × 44 px; no horizontal
page scrolling; sticky actions must not obscure content; analysis
becomes expandable; upload and paste remain equally discoverable; tables
become stacked cards.

## 9. Accessibility

Target WCAG 2.2 AA: - Semantic landmarks and logical heading
hierarchy. - Keyboard-operable navigation, menus, dialogs, and editor
toolbar. - Visible high-contrast focus indicators. - Persistent labels;
placeholders are not labels. - Errors associated with fields and
announced to assistive technology. - Save/processing updates announced
through appropriate live regions. - Status never conveyed by colour
alone. - Support 200% zoom without loss of functionality. - Respect
reduced motion. - Provide a usable keyboard model for the document
editor.

## 10. Content and microcopy

  Prefer                                          Avoid
  ----------------------------------------------- ---------------------------
  Estimated ATS match                             ATS score guarantee
  Evidence found                                  Perfect match
  Not found in supplied CV                        You don't have this skill
  Potentially relevant --- verify before adding   Add this skill
  Formatting risk detected                        Your CV will fail ATS
  AI-generated draft --- review before applying   Ready to send
  Your files remain until you delete them         Your data is always safe

Tone is direct, respectful, and encouraging. Avoid fear-based urgency,
exaggerated claims, and unexplained AI jargon.

## 11. Approved product decisions that must remain visible

-   **Quota:** 3 successful optimizations/month; reset at midnight on
    the first calendar day in `Asia/Kolkata` (IST).
-   **Upload:** 5 MB maximum per file; client and server validation.
-   **OCR:** Excluded from MVP; show selectable-text fallback.
-   **Retention:** Original CV files remain until user deletes them or
    their account.
-   **Canonical document:** Versioned structured JSON is authoritative;
    HTML and exports are derived.
-   **Email confirmation:** Optional; an unconfirmed email alone must
    not block dashboard access in MVP.
-   **Usage accounting:** Failed runs do not consume a successful
    optimization credit.

## 12. Design QA checklist

**Visual quality** - \[ \] Mark and wordmark work in full and compact
forms. - \[ \] Cobalt is used for action, not decoration. - \[ \]
Typography hierarchy is consistent. - \[ \] Cards are selective;
whitespace and dividers create hierarchy. - \[ \] CV is the focal point
in the editor. - \[ \] Match score includes explanation and evidence. -
\[ \] Illustrative content is clearly labeled.

**Core screens** - \[ \] Landing desktop/mobile. - \[ \] Sign-up/login,
Google sign-in, optional confirmation. - \[ \] Empty/populated
dashboard. - \[ \] Intake upload, paste-text, 5 MB validation, OCR
fallback. - \[ \] Processing, retry, timeout, quota exhausted. - \[ \]
Analysis with matched/missing/uncertain states. - \[ \] Editor, save
states, keyboard operation, formatting restrictions. - \[ \] Cover
letter and unresolved placeholders. - \[ \] Applications history and
deletion. - \[ \] Privacy and retention settings.

**Responsive/accessibility** - \[ \] 1440, 1280, 1024, 768, 390, and 360
px widths. - \[ \] Keyboard-only completion of core flows. - \[ \] WCAG
2.2 AA contrast. - \[ \] Screen-reader labels and status
announcements. - \[ \] Reduced-motion behaviour. - \[ \] 200% zoom.

**Document integrity** - \[ \] Structured JSON round-trip preserves
content and formatting semantics. - \[ \] HTML is sanitized and derived
from canonical JSON. - \[ \] PDF/DOCX/text exports derive from the same
JSON. - \[ \] Exported CV remains single-column and ATS-readable. - \[
\] Generated PDF/DOCX text extraction is verified. - \[ \] Editor-only
styling does not leak into exports.

## 13. Implementation handoff

Implement tokens as CSS variables and map them to Tailwind theme values.
Build reusable primitives before screen-specific compositions. Keep
semantic component states consistent. Use real application data in
previews and explicitly label illustrative content.

**Suggested sequence** 1. Tokens, typography, buttons, fields, surfaces,
navigation shell. 2. Landing page and authentication. 3. Dashboard,
application list, and intake. 4. Analysis report and evidence
components. 5. Document editor and analysis rail. 6. Cover-letter
editor, export states, and privacy settings. 7. Responsive,
accessibility, and visual regression QA.

**Approval note:** This refresh changes the visual and interaction
specification only. It does not alter the approved MVP scope or the
quota, retention, upload, OCR, canonical-document, and authentication
decisions in `PRD.md`.
