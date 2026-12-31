use audit_check::{load_audit_log, render_markdown_report, validate, Severity};
use std::env;
use std::fs;
use std::process;

fn usage() -> ! {
    eprintln!("Usage:");
    eprintln!("  audit-check validate <path/to/audit.json>");
    eprintln!("  audit-check report   <path/to/audit.json>");
    process::exit(2);
}

fn main() {
    let args: Vec<String> = env::args().collect();
    if args.len() != 3 {
        usage();
    }

    let command = args[1].as_str();
    let path = &args[2];

    let content = fs::read_to_string(path).unwrap_or_else(|err| {
        eprintln!("Failed to read '{path}': {err}");
        process::exit(1);
    });

    let log = load_audit_log(&content).unwrap_or_else(|err| {
        eprintln!("Failed to parse '{path}': {err}");
        process::exit(1);
    });

    let diagnostics = validate(&log);
    let error_count = diagnostics
        .iter()
        .filter(|d| d.severity == Severity::Error)
        .count();

    match command {
        "validate" => {
            if diagnostics.is_empty() {
                println!(
                    "OK: {} session(s) validated with 0 errors and 0 warnings.",
                    log.sessions.len()
                );
            } else {
                for d in &diagnostics {
                    let tag = match d.severity {
                        Severity::Error => "ERROR",
                        Severity::Warning => "WARN",
                    };
                    println!("[{tag} {}] {}: {}", d.rule, d.session_id, d.message);
                }
            }
            if error_count > 0 {
                process::exit(1);
            }
        }
        "report" => {
            let report = render_markdown_report(&log, &diagnostics);
            print!("{report}");
            if error_count > 0 {
                process::exit(1);
            }
        }
        _ => usage(),
    }
}
