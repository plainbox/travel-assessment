//! Offline evidence validator and weekly findings compiler for `travel-assessment`.
//!
//! Mirrors the canonical 6 weeks, 15 success criteria, and 36 sessions (`S01`–`S36`)
//! defined in `plan.js` and `app.js`, without introducing any network calls or
//! external dependencies.

pub mod json;

use json::JsonValue;
use std::collections::{BTreeMap, BTreeSet};

pub const WEEKS: [&str; 6] = [
    "Systems, accounts and permissions",
    "Packages, partners and corporate travel",
    "Flight bookings, documents and departures",
    "Payments and daily accounting",
    "Disruptions, refunds and continuity",
    "Technical review and management decisions",
];

pub const CRITERIA: [&str; 15] = [
    "An approved product can be traced to suppliers, dates, costs and selling terms.",
    "A user can obtain, recover and close an appropriate account.",
    "Staff can explain who may see, edit, export and approve each record.",
    "A partner sale can be attributed to the right agency and commercial terms.",
    "A confirmed reservation can be retrieved and linked to the accepted offer.",
    "Each verified receipt is allocated once or listed as unresolved.",
    "Every passenger and purchased service is fulfilled or flagged for action.",
    "Supplier statements, amounts due and remittances can be matched.",
    "The latest itinerary and messages can be traced to recipients and times.",
    "A failed or incomplete sale has an owner and next customer update.",
    "Finance can trace a transaction in both directions through the ledger.",
    "Daily reports identify periods, currencies, totals and differences.",
    "A second employee can reconstruct earlier versions and decisions.",
    "The team can show a tested recovery route or identify missing evidence.",
    "Management can identify asset owners, renewal dates and handover rights.",
];

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct SessionMeta {
    pub id: &'static str,
    pub week: usize,
    pub planned_date: &'static str,
    pub title: &'static str,
    pub question_count: usize,
    pub criterion_id: usize,
    pub needs_reschedule: bool,
}

/// Canonical 36-session catalog synchronized with `plan.js` and `app.js` (`mapped`).
pub const SESSIONS: [SessionMeta; 36] = [
    SessionMeta { id: "S01", week: 1, planned_date: "2027-01-04", title: "Systems and owners", question_count: 6, criterion_id: 15, needs_reschedule: false },
    SessionMeta { id: "S02", week: 1, planned_date: "2027-01-05", title: "Traveller registration", question_count: 6, criterion_id: 2, needs_reschedule: false },
    SessionMeta { id: "S03", week: 1, planned_date: "2027-01-06", title: "Traveller self-service", question_count: 6, criterion_id: 2, needs_reschedule: false },
    SessionMeta { id: "S04", week: 1, planned_date: "2027-01-07", title: "Employee account creation", question_count: 6, criterion_id: 3, needs_reschedule: false },
    SessionMeta { id: "S05", week: 1, planned_date: "2027-01-08", title: "Employee and agent views", question_count: 6, criterion_id: 3, needs_reschedule: false },
    SessionMeta { id: "S06", week: 1, planned_date: "2027-01-09", title: "Old and current data", question_count: 6, criterion_id: 13, needs_reschedule: false },
    SessionMeta { id: "S07", week: 2, planned_date: "2027-01-11", title: "Create a holiday package", question_count: 7, criterion_id: 1, needs_reschedule: false },
    SessionMeta { id: "S08", week: 2, planned_date: "2027-01-12", title: "Approve and publish a package", question_count: 6, criterion_id: 1, needs_reschedule: false },
    SessionMeta { id: "S09", week: 2, planned_date: "2027-01-13", title: "Partner onboarding", question_count: 6, criterion_id: 4, needs_reschedule: false },
    SessionMeta { id: "S10", week: 2, planned_date: "2027-01-14", title: "Partner sale", question_count: 6, criterion_id: 4, needs_reschedule: false },
    SessionMeta { id: "S11", week: 2, planned_date: "2027-01-15", title: "Custom itinerary", question_count: 6, criterion_id: 9, needs_reschedule: false },
    SessionMeta { id: "S12", week: 2, planned_date: "2027-01-16", title: "Corporate travel", question_count: 6, criterion_id: 3, needs_reschedule: false },
    SessionMeta { id: "S13", week: 3, planned_date: "2027-01-18", title: "Domestic flight search", question_count: 6, criterion_id: 1, needs_reschedule: false },
    SessionMeta { id: "S14", week: 3, planned_date: "2027-01-19", title: "Quotation and acceptance", question_count: 6, criterion_id: 5, needs_reschedule: false },
    SessionMeta { id: "S15", week: 3, planned_date: "2027-01-20", title: "Reservation and PNR", question_count: 6, criterion_id: 5, needs_reschedule: false },
    SessionMeta { id: "S16", week: 3, planned_date: "2027-01-21", title: "Ticket issuance", question_count: 6, criterion_id: 7, needs_reschedule: false },
    SessionMeta { id: "S17", week: 3, planned_date: "2027-01-22", title: "Document delivery", question_count: 6, criterion_id: 9, needs_reschedule: false },
    SessionMeta { id: "S18", week: 3, planned_date: "2027-01-23", title: "Group departure", question_count: 6, criterion_id: 7, needs_reschedule: false },
    SessionMeta { id: "S19", week: 4, planned_date: "2027-01-25", title: "Payment instructions", question_count: 6, criterion_id: 6, needs_reschedule: false },
    SessionMeta { id: "S20", week: 4, planned_date: "2027-01-26", title: "Shared QR payments", question_count: 7, criterion_id: 6, needs_reschedule: false },
    SessionMeta { id: "S21", week: 4, planned_date: "2027-01-27", title: "One payment, many tickets", question_count: 6, criterion_id: 7, needs_reschedule: false },
    SessionMeta { id: "S22", week: 4, planned_date: "2027-01-28", title: "Deposits and instalments", question_count: 6, criterion_id: 6, needs_reschedule: false },
    SessionMeta { id: "S23", week: 4, planned_date: "2027-01-29", title: "Supplier settlement", question_count: 6, criterion_id: 8, needs_reschedule: false },
    SessionMeta { id: "S24", week: 4, planned_date: "2027-01-30", title: "Daily closing", question_count: 7, criterion_id: 12, needs_reschedule: false },
    SessionMeta { id: "S25", week: 5, planned_date: "2027-02-01", title: "Paid but no ticket", question_count: 6, criterion_id: 10, needs_reschedule: false },
    SessionMeta { id: "S26", week: 5, planned_date: "2027-02-02", title: "Airline schedule change", question_count: 6, criterion_id: 9, needs_reschedule: false },
    SessionMeta { id: "S27", week: 5, planned_date: "2027-02-03", title: "Cancellations and refunds", question_count: 6, criterion_id: 11, needs_reschedule: false },
    SessionMeta { id: "S28", week: 5, planned_date: "2027-02-04", title: "Reissue and disputes", question_count: 6, criterion_id: 11, needs_reschedule: false },
    SessionMeta { id: "S29", week: 5, planned_date: "2027-02-05", title: "Staff departure", question_count: 6, criterion_id: 3, needs_reschedule: false },
    SessionMeta { id: "S30", week: 5, planned_date: "2027-02-06", title: "Website outage", question_count: 6, criterion_id: 14, needs_reschedule: true },
    SessionMeta { id: "S31", week: 6, planned_date: "2027-02-08", title: "Hosting and continuity", question_count: 6, criterion_id: 15, needs_reschedule: false },
    SessionMeta { id: "S32", week: 6, planned_date: "2027-02-09", title: "Developer walkthrough", question_count: 6, criterion_id: 13, needs_reschedule: false },
    SessionMeta { id: "S33", week: 6, planned_date: "2027-02-10", title: "Transaction replay", question_count: 6, criterion_id: 13, needs_reschedule: false },
    SessionMeta { id: "S34", week: 6, planned_date: "2027-02-11", title: "Independent reconciliation", question_count: 6, criterion_id: 11, needs_reschedule: false },
    SessionMeta { id: "S35", week: 6, planned_date: "2027-02-12", title: "Evidence review", question_count: 6, criterion_id: 13, needs_reschedule: false },
    SessionMeta { id: "S36", week: 6, planned_date: "2027-02-13", title: "Management decision", question_count: 6, criterion_id: 15, needs_reschedule: false },
];

pub fn session_meta(id: &str) -> Option<&'static SessionMeta> {
    SESSIONS.iter().find(|s| s.id == id)
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum WorkRoute {
    Unknown,
    Website,
    OutsideWebsite,
    Both,
    Unavailable,
    NotApplicable,
}

impl WorkRoute {
    pub fn parse(s: &str) -> Result<Self, String> {
        match s {
            "Unknown" => Ok(Self::Unknown),
            "Website" => Ok(Self::Website),
            "Outside website" => Ok(Self::OutsideWebsite),
            "Both" => Ok(Self::Both),
            "Unavailable" => Ok(Self::Unavailable),
            "Not applicable" => Ok(Self::NotApplicable),
            other => Err(format!("invalid route '{other}'")),
        }
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum EvidenceBasis {
    Pending,
    Seen,
    ExplainedOnly,
    DocumentChecked,
    Deferred,
}

impl EvidenceBasis {
    pub fn parse(s: &str) -> Result<Self, String> {
        match s {
            "Pending" => Ok(Self::Pending),
            "Seen" => Ok(Self::Seen),
            "Explained only" => Ok(Self::ExplainedOnly),
            "Document checked" => Ok(Self::DocumentChecked),
            "Deferred" => Ok(Self::Deferred),
            other => Err(format!("invalid evidence basis '{other}'")),
        }
    }

    pub fn is_verified(self) -> bool {
        matches!(self, Self::Seen | Self::DocumentChecked)
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum SessionRating {
    InsufficientEvidence,
    Met,
    PartlyMet,
    Unmet,
    NotApplicable,
}

impl SessionRating {
    pub fn parse(s: &str) -> Result<Self, String> {
        match s {
            "Insufficient evidence" => Ok(Self::InsufficientEvidence),
            "Met" => Ok(Self::Met),
            "Partly met" => Ok(Self::PartlyMet),
            "Unmet" => Ok(Self::Unmet),
            "Not applicable" => Ok(Self::NotApplicable),
            other => Err(format!("invalid outcome rating '{other}'")),
        }
    }

    pub fn as_str(self) -> &'static str {
        match self {
            Self::InsufficientEvidence => "Insufficient evidence",
            Self::Met => "Met",
            Self::PartlyMet => "Partly met",
            Self::Unmet => "Unmet",
            Self::NotApplicable => "Not applicable",
        }
    }

    pub fn needs_follow_up(self) -> bool {
        matches!(
            self,
            Self::InsufficientEvidence | Self::PartlyMet | Self::Unmet
        )
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ScheduleChange {
    pub revised_date: String,
    pub new_start: String,
    pub reason: String,
    pub agreed_by_role: String,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Observation {
    pub question_index: usize,
    pub route: WorkRoute,
    pub basis: EvidenceBasis,
    pub video_from: String,
    pub video_to: String,
    pub steps_and_result: String,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct CorrectionEntry {
    pub question_index: usize,
    pub recorded_at: String,
    pub reviewer_role: String,
    pub note: String,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct SessionRecord {
    pub id: String,
    pub actual_date: String,
    pub start_time: String,
    pub end_time: String,
    pub operator_role: String,
    pub demo_video_id: String,
    pub schedule_change: Option<ScheduleChange>,
    pub observations: Vec<Observation>,
    pub rating: SessionRating,
    pub follow_up_role: String,
    pub due_date: String,
    pub outstanding_notes: String,
    pub corrections: Vec<CorrectionEntry>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct AuditLog {
    pub audit_label: String,
    pub is_fictional: bool,
    pub sessions: Vec<SessionRecord>,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Severity {
    Error,
    Warning,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Diagnostic {
    pub rule: &'static str,
    pub severity: Severity,
    pub session_id: String,
    pub message: String,
}

fn opt_str(map: &BTreeMap<String, JsonValue>, key: &str) -> Result<String, String> {
    match map.get(key) {
        None | Some(JsonValue::Null) => Ok(String::new()),
        Some(JsonValue::Str(s)) => Ok(s.clone()),
        Some(_) => Err(format!("field '{key}' must be a string")),
    }
}

fn req_str(map: &BTreeMap<String, JsonValue>, key: &str) -> Result<String, String> {
    map.get(key)
        .and_then(JsonValue::as_str)
        .map(str::to_string)
        .ok_or_else(|| format!("missing or non-string field '{key}'"))
}

pub fn load_audit_log(input: &str) -> Result<AuditLog, String> {
    let root = json::parse(input).map_err(|e| e.to_string())?;
    let obj = root
        .as_object()
        .ok_or_else(|| "top-level JSON must be an object".to_string())?;

    let audit_label = req_str(obj, "audit_label")?;
    let is_fictional = obj
        .get("is_fictional")
        .and_then(JsonValue::as_bool)
        .unwrap_or(false);

    let raw_sessions = obj
        .get("sessions")
        .and_then(JsonValue::as_array)
        .ok_or_else(|| "missing or non-array field 'sessions'".to_string())?;

    let mut sessions = Vec::with_capacity(raw_sessions.len());
    for (idx, item) in raw_sessions.iter().enumerate() {
        let s = item
            .as_object()
            .ok_or_else(|| format!("sessions[{idx}] must be an object"))?;
        let id = req_str(s, "id")?;

        let schedule_change = match s.get("schedule_change") {
            None | Some(JsonValue::Null) => None,
            Some(v) => {
                let sc = v
                    .as_object()
                    .ok_or_else(|| format!("{id}: 'schedule_change' must be an object or null"))?;
                Some(ScheduleChange {
                    revised_date: opt_str(sc, "revised_date")?,
                    new_start: opt_str(sc, "new_start")?,
                    reason: opt_str(sc, "reason")?,
                    agreed_by_role: opt_str(sc, "agreed_by_role")?,
                })
            }
        };

        let raw_obs = s
            .get("observations")
            .and_then(JsonValue::as_array)
            .ok_or_else(|| format!("{id}: missing or non-array 'observations'"))?;

        let mut observations = Vec::with_capacity(raw_obs.len());
        for (o_idx, raw_o) in raw_obs.iter().enumerate() {
            let o = raw_o
                .as_object()
                .ok_or_else(|| format!("{id}: observations[{o_idx}] must be an object"))?;
            let question_index = o
                .get("question_index")
                .and_then(JsonValue::as_usize)
                .ok_or_else(|| format!("{id}: observations[{o_idx}] missing integer 'question_index'"))?;
            let route = WorkRoute::parse(&req_str(o, "route")?)
                .map_err(|e| format!("{id} Q{question_index:02}: {e}"))?;
            let basis = EvidenceBasis::parse(&req_str(o, "basis")?)
                .map_err(|e| format!("{id} Q{question_index:02}: {e}"))?;
            observations.push(Observation {
                question_index,
                route,
                basis,
                video_from: opt_str(o, "video_from")?,
                video_to: opt_str(o, "video_to")?,
                steps_and_result: opt_str(o, "steps_and_result")?,
            });
        }

        let mut corrections = Vec::new();
        if let Some(raw_corr) = s.get("corrections") {
            let arr = raw_corr
                .as_array()
                .ok_or_else(|| format!("{id}: 'corrections' must be an array"))?;
            for (c_idx, raw_c) in arr.iter().enumerate() {
                let c = raw_c
                    .as_object()
                    .ok_or_else(|| format!("{id}: corrections[{c_idx}] must be an object"))?;
                let question_index = c
                    .get("question_index")
                    .and_then(JsonValue::as_usize)
                    .ok_or_else(|| format!("{id}: corrections[{c_idx}] missing 'question_index'"))?;
                corrections.push(CorrectionEntry {
                    question_index,
                    recorded_at: opt_str(c, "recorded_at")?,
                    reviewer_role: opt_str(c, "reviewer_role")?,
                    note: opt_str(c, "note")?,
                });
            }
        }

        let rating = SessionRating::parse(&req_str(s, "rating")?)
            .map_err(|e| format!("{id}: {e}"))?;

        sessions.push(SessionRecord {
            id,
            actual_date: opt_str(s, "actual_date")?,
            start_time: opt_str(s, "start_time")?,
            end_time: opt_str(s, "end_time")?,
            operator_role: opt_str(s, "operator_role")?,
            demo_video_id: opt_str(s, "demo_video_id")?,
            schedule_change,
            observations,
            rating,
            follow_up_role: opt_str(s, "follow_up_role")?,
            due_date: opt_str(s, "due_date")?,
            outstanding_notes: opt_str(s, "outstanding_notes")?,
            corrections,
        });
    }

    Ok(AuditLog {
        audit_label,
        is_fictional,
        sessions,
    })
}

pub fn parse_hms(ts: &str) -> Option<u32> {
    let mut parts = ts.split(':');
    let h: u32 = parts.next()?.parse().ok()?;
    let m: u32 = parts.next()?.parse().ok()?;
    let s: u32 = parts.next()?.parse().ok()?;
    if parts.next().is_some() || m >= 60 || s >= 60 {
        return None;
    }
    Some(h * 3600 + m * 60 + s)
}

pub fn validate(log: &AuditLog) -> Vec<Diagnostic> {
    let mut out = Vec::new();
    let mut seen_sessions = BTreeSet::new();

    for record in &log.sessions {
        let Some(meta) = session_meta(&record.id) else {
            out.push(Diagnostic {
                rule: "R1",
                severity: Severity::Error,
                session_id: record.id.clone(),
                message: format!("unknown session ID '{}' (expected S01–S36)", record.id),
            });
            continue;
        };

        if !seen_sessions.insert(record.id.as_str()) {
            out.push(Diagnostic {
                rule: "R1",
                severity: Severity::Error,
                session_id: record.id.clone(),
                message: "duplicate session entry in audit log".to_string(),
            });
        }

        // R1: Validate question indices and detect duplicates.
        let mut seen_questions = BTreeSet::new();
        for obs in &record.observations {
            if obs.question_index == 0 || obs.question_index > meta.question_count {
                out.push(Diagnostic {
                    rule: "R1",
                    severity: Severity::Error,
                    session_id: record.id.clone(),
                    message: format!(
                        "question_index {} out of range (expected 1..={})",
                        obs.question_index, meta.question_count
                    ),
                });
            } else if !seen_questions.insert(obs.question_index) {
                out.push(Diagnostic {
                    rule: "R1",
                    severity: Severity::Error,
                    session_id: record.id.clone(),
                    message: format!("duplicate observation for Q{:02}", obs.question_index),
                });
            }

            // R3: Timestamp format & ordering, plus steps for Seen observations.
            let has_from = !obs.video_from.trim().is_empty();
            let has_to = !obs.video_to.trim().is_empty();
            if has_from || has_to {
                match (parse_hms(&obs.video_from), parse_hms(&obs.video_to)) {
                    (Some(from_s), Some(to_s)) if from_s <= to_s => {}
                    (Some(_), Some(_)) => out.push(Diagnostic {
                        rule: "R3",
                        severity: Severity::Error,
                        session_id: record.id.clone(),
                        message: format!(
                            "Q{:02}: video_from ({}) is after video_to ({})",
                            obs.question_index, obs.video_from, obs.video_to
                        ),
                    }),
                    _ => out.push(Diagnostic {
                        rule: "R3",
                        severity: Severity::Error,
                        session_id: record.id.clone(),
                        message: format!(
                            "Q{:02}: video_from ('{}') and video_to ('{}') must both use HH:MM:SS format",
                            obs.question_index, obs.video_from, obs.video_to
                        ),
                    }),
                }
            }

            if obs.basis == EvidenceBasis::Seen {
                if obs.steps_and_result.trim().is_empty() {
                    out.push(Diagnostic {
                        rule: "R3",
                        severity: Severity::Error,
                        session_id: record.id.clone(),
                        message: format!(
                            "Q{:02}: 'Seen' observation requires non-empty steps_and_result",
                            obs.question_index
                        ),
                    });
                }
                if !record.demo_video_id.trim().is_empty() && (!has_from || !has_to) {
                    out.push(Diagnostic {
                        rule: "R3",
                        severity: Severity::Error,
                        session_id: record.id.clone(),
                        message: format!(
                            "Q{:02}: 'Seen' observation with recording '{}' requires video_from and video_to timestamps",
                            obs.question_index, record.demo_video_id
                        ),
                    });
                }
            }
        }

        // R2: Evidence floor for `Met`.
        if record.rating == SessionRating::Met {
            if seen_questions.len() < meta.question_count {
                out.push(Diagnostic {
                    rule: "R2",
                    severity: Severity::Error,
                    session_id: record.id.clone(),
                    message: format!(
                        "cannot rate 'Met': only {}/{} questions recorded",
                        seen_questions.len(),
                        meta.question_count
                    ),
                });
            }
            if record
                .observations
                .iter()
                .any(|o| matches!(o.basis, EvidenceBasis::Pending | EvidenceBasis::Deferred))
            {
                out.push(Diagnostic {
                    rule: "R2",
                    severity: Severity::Error,
                    session_id: record.id.clone(),
                    message: "cannot rate 'Met' while any observation is 'Pending' or 'Deferred'"
                        .to_string(),
                });
            }
            if !record.observations.iter().any(|o| o.basis.is_verified()) {
                out.push(Diagnostic {
                    rule: "R2",
                    severity: Severity::Error,
                    session_id: record.id.clone(),
                    message: "cannot rate 'Met' without at least one 'Seen' or 'Document checked' observation".to_string(),
                });
            }
        }

        // R4: Provisional reschedule check for S30 (2027-02-06).
        if meta.needs_reschedule {
            let moved_date = !record.actual_date.trim().is_empty()
                && record.actual_date.trim() != meta.planned_date;
            let documented_change = record.schedule_change.as_ref().is_some_and(|sc| {
                !sc.revised_date.trim().is_empty()
                    && !sc.reason.trim().is_empty()
                    && !sc.agreed_by_role.trim().is_empty()
            });
            if !moved_date && !documented_change {
                out.push(Diagnostic {
                    rule: "R4",
                    severity: Severity::Warning,
                    session_id: record.id.clone(),
                    message: format!(
                        "{} is provisionally on {} and must be rescheduled with revised_date, reason, and agreed_by_role",
                        meta.id, meta.planned_date
                    ),
                });
            }
        }

        // R5: Append-only correction entries (`S35`).
        for (idx, corr) in record.corrections.iter().enumerate() {
            if corr.question_index == 0 || corr.question_index > meta.question_count {
                out.push(Diagnostic {
                    rule: "R5",
                    severity: Severity::Error,
                    session_id: record.id.clone(),
                    message: format!(
                        "corrections[{idx}]: question_index {} out of range (1..={})",
                        corr.question_index, meta.question_count
                    ),
                });
            }
            if corr.recorded_at.trim().is_empty()
                || corr.reviewer_role.trim().is_empty()
                || corr.note.trim().is_empty()
            {
                out.push(Diagnostic {
                    rule: "R5",
                    severity: Severity::Error,
                    session_id: record.id.clone(),
                    message: format!(
                        "corrections[{idx}]: append-only correction requires recorded_at, reviewer_role, and note"
                    ),
                });
            }
        }

        // R6: Follow-up accountability for open outcomes.
        if record.rating.needs_follow_up()
            && (record.follow_up_role.trim().is_empty() || record.due_date.trim().is_empty())
        {
            out.push(Diagnostic {
                rule: "R6",
                severity: Severity::Warning,
                session_id: record.id.clone(),
                message: format!(
                    "outcome '{}' should specify both follow_up_role and due_date",
                    record.rating.as_str()
                ),
            });
        }
    }

    out
}

pub fn render_markdown_report(log: &AuditLog, diagnostics: &[Diagnostic]) -> String {
    let by_id: BTreeMap<&str, &SessionRecord> =
        log.sessions.iter().map(|s| (s.id.as_str(), s)).collect();

    let errors = diagnostics
        .iter()
        .filter(|d| d.severity == Severity::Error)
        .count();
    let warnings = diagnostics
        .iter()
        .filter(|d| d.severity == Severity::Warning)
        .count();

    let mut md = String::new();
    md.push_str(&format!("# Travel Operations Audit Summary — {}\n\n", log.audit_label));
    if log.is_fictional {
        md.push_str("> **Practice / Fictional Data Only** — Not a live company audit record.\n\n");
    }
    md.push_str(&format!(
        "- **Sessions recorded:** {} / 36\n- **Validation status:** {} error(s), {} warning(s)\n\n",
        by_id.len(),
        errors,
        warnings
    ));

    md.push_str("## Weekly Progress\n\n");
    md.push_str("| Week | Theme | Recorded | Met | Open / Follow-up |\n");
    md.push_str("|---:|---|---:|---:|---:|\n");
    for (w_idx, theme) in WEEKS.iter().enumerate() {
        let week_num = w_idx + 1;
        let week_sessions: Vec<&SessionMeta> =
            SESSIONS.iter().filter(|s| s.week == week_num).collect();
        let mut recorded = 0usize;
        let mut met = 0usize;
        let mut open = 0usize;
        for meta in week_sessions {
            if let Some(rec) = by_id.get(meta.id) {
                recorded += 1;
                if rec.rating == SessionRating::Met {
                    met += 1;
                } else if rec.rating.needs_follow_up() {
                    open += 1;
                }
            }
        }
        md.push_str(&format!(
            "| Week {week_num:02} | {theme} | {recorded}/6 | {met} | {open} |\n"
        ));
    }

    md.push_str("\n## 15 Management Success Criteria\n\n");
    md.push_str("| # | Criterion | Mapped Sessions | Status |\n");
    md.push_str("|---:|---|---|---|\n");
    for (idx, text) in CRITERIA.iter().enumerate() {
        let cid = idx + 1;
        let mapped: Vec<&SessionMeta> =
            SESSIONS.iter().filter(|s| s.criterion_id == cid).collect();
        let id_list = mapped
            .iter()
            .map(|s| s.id)
            .collect::<Vec<_>>()
            .join(", ");
        let statuses: Vec<String> = mapped
            .iter()
            .map(|s| match by_id.get(s.id) {
                Some(rec) => format!("{}: {}", s.id, rec.rating.as_str()),
                None => format!("{}: Pending", s.id),
            })
            .collect();
        md.push_str(&format!(
            "| {cid:02} | {text} | {id_list} | {} |\n",
            statuses.join("; ")
        ));
    }

    md.push_str("\n## Open Follow-ups\n\n");
    let mut any_followup = false;
    for meta in &SESSIONS {
        if let Some(rec) = by_id.get(meta.id) {
            if rec.rating.needs_follow_up() {
                any_followup = true;
                let owner = if rec.follow_up_role.is_empty() {
                    "(unassigned)"
                } else {
                    &rec.follow_up_role
                };
                let due = if rec.due_date.is_empty() {
                    "(no due date)"
                } else {
                    &rec.due_date
                };
                md.push_str(&format!(
                    "- **{} — {}** ({}): Owner `{}` · Due `{}` · {}\n",
                    meta.id,
                    meta.title,
                    rec.rating.as_str(),
                    owner,
                    due,
                    if rec.outstanding_notes.is_empty() {
                        "No follow-up note recorded."
                    } else {
                        &rec.outstanding_notes
                    }
                ));
            }
        }
    }
    if !any_followup {
        md.push_str("_No open follow-ups in recorded sessions._\n");
    }

    if !diagnostics.is_empty() {
        md.push_str("\n## Validation Diagnostics\n\n");
        for d in diagnostics {
            let tag = match d.severity {
                Severity::Error => "ERROR",
                Severity::Warning => "WARN",
            };
            md.push_str(&format!(
                "- `[{tag} {}]` **{}**: {}\n",
                d.rule, d.session_id, d.message
            ));
        }
    }

    md
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn catalog_matches_plan_js_totals() {
        assert_eq!(WEEKS.len(), 6);
        assert_eq!(CRITERIA.len(), 15);
        assert_eq!(SESSIONS.len(), 36);
        let total_questions: usize = SESSIONS.iter().map(|s| s.question_count).sum();
        assert_eq!(total_questions, 219);
        assert!(session_meta("S30").unwrap().needs_reschedule);
        assert_eq!(session_meta("S20").unwrap().criterion_id, 6);
    }

    #[test]
    fn rejects_met_when_only_explained_or_incomplete() {
        let input = r#"{
          "audit_label": "Unit Test",
          "is_fictional": true,
          "sessions": [
            {
              "id": "S01",
              "demo_video_id": "V01",
              "rating": "Met",
              "observations": [
                {
                  "question_index": 1,
                  "route": "Website",
                  "basis": "Explained only",
                  "video_from": "00:01:00",
                  "video_to": "00:02:00",
                  "steps_and_result": "Described verbally."
                }
              ]
            }
          ]
        }"#;
        let log = load_audit_log(input).expect("valid JSON");
        let diags = validate(&log);
        assert!(diags
            .iter()
            .any(|d| d.rule == "R2" && d.message.contains("only 1/6")));
        assert!(diags
            .iter()
            .any(|d| d.rule == "R2" && d.message.contains("at least one 'Seen'")));
    }

    #[test]
    fn catches_reversed_timestamps_and_unrescheduled_s30() {
        let input = r#"{
          "audit_label": "Timestamp Test",
          "is_fictional": true,
          "sessions": [
            {
              "id": "S30",
              "actual_date": "2027-02-06",
              "demo_video_id": "V30",
              "rating": "Insufficient evidence",
              "follow_up_role": "Operations Lead",
              "due_date": "2027-02-10",
              "observations": [
                {
                  "question_index": 1,
                  "route": "Outside website",
                  "basis": "Seen",
                  "video_from": "00:10:00",
                  "video_to": "00:05:00",
                  "steps_and_result": "Reviewed backup log."
                }
              ]
            }
          ]
        }"#;
        let log = load_audit_log(input).expect("valid JSON");
        let diags = validate(&log);
        assert!(diags
            .iter()
            .any(|d| d.rule == "R3" && d.severity == Severity::Error));
        assert!(diags
            .iter()
            .any(|d| d.rule == "R4" && d.severity == Severity::Warning));
    }

    #[test]
    fn validates_append_only_corrections_and_renders_report() {
        let sample = include_str!("../examples/fictional-audit.json");
        let log = load_audit_log(sample).expect("sample parses");
        let diags = validate(&log);
        assert_eq!(
            diags.iter().filter(|d| d.severity == Severity::Error).count(),
            0,
            "unexpected errors: {diags:?}"
        );
        let md = render_markdown_report(&log, &diags);
        assert!(md.contains("Week 04 | Payments and daily accounting | 1/6"));
        assert!(md.contains("S20: Partly met"));
        assert!(md.contains("R4"));
    }
}
