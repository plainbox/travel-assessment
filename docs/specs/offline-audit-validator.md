# Plain-English Specification: Offline Audit Evidence Validator & Weekly Findings Compiler (`audit-check`)

## 1. Problem Statement

The `travel-assessment` site (`https://assessment.habitatmalaysia.org/`) intentionally collects **zero data**:

- Its Content Security Policy sets `connect-src 'none'` and `form-action 'none'`.
- Practice entries live only in browser memory (`drafts` in `app.js`) and are cleared on reload or tab close.
- Management approval, real observation notes, and approved recordings must stay in a **private company record**, never in this public repository.

However, once management approves the 36 one-hour Zoom demonstrations (4 Jan – 13 Feb 2027), the operations lead, observer, and Finance reviewer still need a reliable, repeatable offline workflow to:

1. Store structured private session notes locally using the exact 36-session, 219-question, 15-criteria structure defined in `plan.js` and `app.js`.
2. Enforce the proposal's own evidence discipline automatically before publishing weekly findings (for example, preventing a session from being marked `Met` when observations are still `Pending`, `Deferred`, or `Explained only`).
3. Preserve **append-only corrections** (`S35` Evidence review: *"Where is the correction stored without replacing the original?"*).
4. Roll up session records into reproducible **weekly summaries** and a **15-criteria management report** showing open gaps, follow-up owners, and due dates.

## 2. Goals and Non-Goals

### Goals
- **100% Offline & Local-Only:** Zero network access, zero cloud dependencies, zero telemetry. Runs on local private JSON files stored in restricted company storage.
- **Canonical Alignment:** Mirrors the exact 6 weeks, 15 success criteria, 36 stable session IDs (`S01`–`S36`), 219 questions, and session-to-criterion mapping in `plan.js` and `app.js`.
- **Evidence Integrity Enforcement:** Catches contradictory ratings, missing observation notes, invalid video timestamps, unrescheduled `S30` (`2027-02-06`), and non-append-only edits.
- **Deterministic Management Output:** Generates clean Markdown reports grouped by week and by the 15 success criteria, highlighting outstanding evidence and follow-up roles.
- **Zero Impact on the Static Site:** Does not alter the zero-build browser experience or weaken the strict CSP of `index.html`.

### Non-Goals
- Does **not** upload, sync, or host real company audit records.
- Does **not** replace Finance's independent verification of bank credits, supplier statements, or legal compliance.
- Does **not** connect to live travel booking, email, or payment systems.

## 3. Data Model (Private Local JSON)

An audit log file (stored strictly outside this public repository) is a JSON object:

```json
{
  "audit_label": "Fictional Practice Run",
  "is_fictional": true,
  "sessions": [
    {
      "id": "S20",
      "actual_date": "2027-01-26",
      "start_time": "10:00",
      "end_time": "10:55",
      "operator_role": "Finance Officer (Fictional)",
      "demo_video_id": "V20",
      "schedule_change": null,
      "observations": [
        {
          "question_index": 1,
          "route": "Outside website",
          "basis": "Document checked",
          "video_from": "00:02:10",
          "video_to": "00:06:45",
          "steps_and_result": "Bank portal -> statement export -> matched unique reference."
        }
      ],
      "rating": "Partly met",
      "follow_up_role": "Finance Reviewer",
      "due_date": "2027-02-02",
      "outstanding_notes": "Confirm unidentified credit holding ledger.",
      "corrections": [
        {
          "question_index": 1,
          "recorded_at": "2027-01-27T09:15:00+08:00",
          "reviewer_role": "Second Reviewer",
          "note": "Clarified that screenshot alone was not accepted; bank portal timestamp verified."
        }
      ]
    }
  ]
}
```

### Allowed Enumerations (matching `app.js` form controls)
- `route`: `"Unknown"`, `"Website"`, `"Outside website"`, `"Both"`, `"Unavailable"`, `"Not applicable"`
- `basis`: `"Pending"`, `"Seen"`, `"Explained only"`, `"Document checked"`, `"Deferred"`
- `rating`: `"Insufficient evidence"`, `"Met"`, `"Partly met"`, `"Unmet"`, `"Not applicable"`

## 4. Validation Rules

| Rule | Severity | Plain-English Requirement | Proposal Justification |
|---|---|---|---|
| **R1 — Catalog Integrity** | Error | Every `session.id` must be a valid ID (`S01`–`S36`), appear at most once, and every `question_index` must be in `1..=question_count` without duplicates. | Keeps session IDs and question numbering aligned with `plan.js`. |
| **R2 — Evidence Floor for `Met`** | Error | A session cannot be rated `Met` unless every question in the session is answered, **none** are `Pending` or `Deferred`, and **at least one** observation has `basis` of `Seen` or `Document checked`. | *"Use insufficient evidence when a conclusion would require an unseen record."* / *"A visible button alone cannot establish permission."* |
| **R3 — Timestamp & Step Completeness** | Error | Any `video_from` / `video_to` must use `HH:MM:SS` format with `video_from <= video_to`. Any `Seen` observation must include non-empty `steps_and_result`, and if `demo_video_id` is present, valid timestamps. | *"Record the menu, button, example input, returned result and elapsed video time for each step."* |
| **R4 — Schedule Change (`S30`)** | Warning | `S30` (provisional date `2027-02-06`) must either record a `schedule_change` with `revised_date`, `reason`, and `agreed_by_role`, or run on a different `actual_date`. | Timeline explicitly notes: *"Move 6 February and confirm other dates before booking."* |
| **R5 — Append-Only Corrections (`S35`)** | Error | Every correction entry must reference a valid `question_index`, non-empty `recorded_at`, `reviewer_role`, and `note`, leaving original observations intact. | `S35` Q06: *"Where is the correction stored without replacing the original?"* |
| **R6 — Follow-up Accountability** | Warning | Any session rated `Partly met`, `Unmet`, or `Insufficient evidence` should name a `follow_up_role` and `due_date`. | *"Each finding should identify its supporting evidence, limitations, responsible role and next review date."* |

## 5. CLI Interface

```text
audit-check validate <path/to/audit.json>   # Prints all errors & warnings; exits non-zero on errors
audit-check report   <path/to/audit.json>   # Prints Markdown weekly & 15-criteria summary (after validation)
```

## 6. Implementation Language Comparison: Rust vs. Blood

| Criterion | Rust | Blood (`anomalyco/blood`, OpenCode's language) |
|---|---|---|
| **Maturity & Stability** | Production-stable 1.x; strong backward-compatibility guarantees (`rustc 1.101.0` already installed locally). | Early pre-alpha; breaking language/stdlib changes expected before 1.0; crypto/TLS explicitly unaudited. |
| **Memory & Type Safety** | Compile-time ownership, algebraic enums (`Result`, `EvidenceBasis`, `SessionRating`), zero GC. | Compile-time ownership without explicit lifetime annotations, zero GC, strong static typing. |
| **Testing & Verification** | Built-in `#[test]` unit/integration tests; optional `proptest` for property testing. | Standout conceptual design: native `test` blocks, typed effect/service declarations for automatic mocking, built-in property-based testing + shrinking (`verify`), and sub-second incremental `blood check`/`blood test` tailored to AI agents. |
| **WebAssembly (Browser Future)** | Mature `wasm32` compilation path if `audit-check` is later embedded into `index.html` for offline in-browser validation. | Native LLVM + WASM backend targeting smaller gzipped bundles (~25% smaller in early benchmarks), but pre-alpha tooling. |
| **Workspace & Handover Fit** | **Matches sibling repo `plainbox/artisan`** (`origin/pilot-rust` already uses Rust + SQLite). Meets Criterion 15 & `S31`/`S32` (bus factor, handover, long-term maintainability). | Not installed in workspace; high handover risk for an internal audit tool that management and future maintainers must be able to rebuild reliably. |

### Recommendation
**Use Rust now** (with zero external crates in the starter scaffold so it compiles completely offline with `cargo test`, matching `travel-assessment`'s zero-dependency philosophy and `artisan`'s Rust pilot direction). Re-evaluate **Blood** only in an experimental sandbox once it reaches beta/1.0—its typed effect isolation and built-in property testing are an intriguing fit for future reconciliation rule fuzzing, but pre-alpha tooling is not appropriate for an audit-governance utility today.

## 7. Deployment Note (Hostinger Auto-Deploy)

Because Hostinger deploys `main` automatically to `https://assessment.habitatmalaysia.org/`, before merging this branch into `main` the team should decide whether `tools/audit-check` and `docs/specs/` should:
1. Stay on a separate tooling branch (matching `plainbox/artisan`'s `pilot-rust` vs. `staging` split), **or**
2. Be merged into `main` with Hostinger deploy rules / `.htaccess` preventing public directory listing of `tools/` and `docs/`.

No real company records should ever be placed under `tools/audit-check/examples/` or anywhere in this repository.
