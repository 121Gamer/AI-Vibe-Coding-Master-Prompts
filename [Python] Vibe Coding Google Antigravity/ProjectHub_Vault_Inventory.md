# ProjectHub — Full Software & Tools Inventory
## For: Gemini AntiGravity Vault Creation Session
### Organisation: CrediaBank PMO (formerly Attica Bank)
### Author: Jason Schizas (Ιάσων Σχίζας), PMO Governance
### Date: May 2026

---

## 1. PROJECT OVERVIEW

**ProjectHub** is a Flask-based internal web application for the CrediaBank PMO team (10–20 users), accessible over LAN from any browser — no installation needed on user machines. It wraps and extends a suite of existing Python automation scripts into a unified web interface, and is being built step by step (phased delivery).

**Core purpose:** Parse Jira data, parse Excel project plans, parse emails with attachments — and generate PowerPoint and Word outputs for PMO governance and reporting.

---

## 2. DEPLOYMENT ENVIRONMENT

| Property | Value |
|---|---|
| Hypervisor | VMware vSphere / ESXi |
| OS | Windows Server 2022 Standard |
| Python runtime | 3.11 64-bit (servers) · 3.12 (dev machine) |
| WSGI server | Waitress 2.x |
| Process manager | NSSM (Non-Sucking Service Manager) — runs Waitress as Windows Service |
| LAN access port | TCP 5000 |
| Install constraint | `pip install --user` on dev machine (no admin rights) |

### VM Infrastructure (4 VMs planned)

| VM | Role | IP | Spec | Branch |
|---|---|---|---|---|
| DEV | Development | laptop or 192.168.10.51 | 2 vCPU / 4 GB / 40 GB | `feature/*` |
| UAT | User Acceptance Testing | 192.168.10.52 | 2 vCPU / 4 GB / 60 GB | `develop` / `release/*` |
| PROD | Production | 192.168.10.50 | 4 vCPU / 8 GB / 100 GB | `main` (tagged) |
| Gitea | Git server (self-hosted) | 192.168.10.53 | 1 vCPU / 2 GB / 30 GB | — |

### DNS / hostnames
- `projecthub.credia.local` → 192.168.10.50
- `git.credia.local` → 192.168.10.53

---

## 3. GIT STRATEGY

- **Model:** Simplified Gitflow
- **Branches:** `main` (PROD) · `develop` (UAT) · `feature/*` · `release/*` · `hotfix/*`
- **Protected:** `main` and `develop` — no direct push, PR required
- **Tagging:** every PROD deploy tagged `v1.0.0`, `v1.1.0`, etc.
- **Git hosting:** Gitea (self-hosted, Windows Server, LAN-only)
- **Commit convention:** `feat:` / `fix:` / `chore:` / `docs:` / `refactor:` / `hotfix:`

---

## 4. WEB APPLICATION — ProjectHub (Flask)

### Architecture
```
[User browsers on LAN]  ←HTTP:5000→  [Windows Server 2022 VM]
                                          Waitress WSGI (NSSM Service)
                                          └── Flask app (ProjectHub)
                                               ├── /excel  — Excel parser
                                               ├── /jira   — Jira REST API
                                               └── /email  — IMAP parser
                                          SQLite DB  (D:\data\app.db)
                                          File uploads (D:\data\uploads\)
                                              ↓                  ↓
                                      [Jira Cloud API]   [IMAP Mail Server]
```

### Flask modules (blueprints)
| Module | Route | Status | Description |
|---|---|---|---|
| `excel_parser.py` | `/excel` | Ready | Upload .xlsx, auto-detect EN+EL columns, parse tasks/owners/dates/status/progress |
| `jira_parser.py` | `/jira` | Ready | Jira REST API, JQL search, Kanban grouping, Cloud + Server |
| `email_parser.py` | `/email` | Ready | IMAP connect, folder scan, flag emails with Excel/CSV attachments |
| Database layer | `/data` | Phase 2 | SQLite → persist parsed results |
| Auth / login | `/auth` | Phase 4 | Simple username/password for LAN users |
| Reports | `/reports` | Phase 3 | Cross-module summaries, export to Excel/PDF |

### Templates (HTML)
- `dashboard.html` — main landing page with module tiles
- `excel_parser.html` — drag-drop upload + results table
- `jira_parser.html` — connect form + Kanban view
- `email_parser.html` — IMAP connect + email list

### Environment config (.env per VM)
```
FLASK_ENV=development|uat|production
DEBUG=True|False
DATABASE_URL=sqlite:///D:/data/[env]_app.db
SECRET_KEY=[generated per env]
```

---

## 5. EXISTING PYTHON SCRIPTS (PMO Automation Suite)

All scripts run on Windows (local dev machine, `C:\Users\schizaia_p\...`).
All BAT files auto-detect the report date from the weekly PPTX filename.
All outputs go to `Outputs_YYYY-MM-DD/` subdirectory.

### Script inventory

| Script | Status | Purpose |
|---|---|---|
| `generate_phase_rag_golive_slides.py` | ✅ Stable | RAG status PPTX from Jira CSV. Floating circle shapes, navy headers, 18 rows/slide, continuous numbering. Layout numbers: 1 (project), 4 (PM separator), 5 (footer) |
| `generate_working_group_reports.py` | ✅ Stable | Two-column PPTX: PMO key + project name + members grouped 3/line with ` · `. Fuzzy deduplication 354→281 unique people. XLSX input only (no PPTX) |
| `generate_phase_rag_golive_slides.py` | ✅ Stable | Corporate table PPTX matching `Project_Status_Report_Corporate_Table.pptx` reference |
| `resolve_jira_users.py` | ✅ Stable | Resolve Jira UUIDs to display names. Output → fixed `Resolved Jira Users/` folder |
| `notebooklm_automation.py` | ⚠️ Bug | MoM + Status Report Briefs from NotebookLM transcriptions. Dual mode: `--transcription-moms` / `--status-report` |
| `mpp_to_planner.py` | 🔴 Blocked | Parse MS Project XML → push to Microsoft Planner via Graph API |
| `mp4_preprocessor.py` | ✅ Stable | MP4 audio preprocessing for Transkriptor pipeline |

### Standard input filenames (exact, case-sensitive)
```
Project_Status_Report_YYYY-MM-DD.pptx
PMO All Open Projects (Jira).csv            ← spaces, not underscores
PMO_Completed_Projects_since_01_11_2025__Jira_.csv
Project_Status_Report_Extra_Slides.pptx
PMO All Open Projects (Jira) (all fields).xlsx
```

### BAT automation suite
- `Run_ALL.bat` — auto-detects PPTX date, runs all scripts, reports `[OK]`/`[FAILED]`
- 6 individual BATs — one per script

---

## 6. SEPARATE TOOLS / WORKBOOKS

### PMO Portfolio Resource Matrix (`PMO_Portfolio_Resource_Matrix.xlsx`)
- **Status:** ✅ Confirmed stable baseline (March 2026)
- 3 sheets: Resource Matrix · People Directory · Capacity Planning
- 14 programmes tracked (Aurora/Digital Transformation, MALTA, ICE, RDARR, Galene, AMLA, VBM, Mastercard Migration, Pantelakis, others)
- 44 people loaded (150 slots), 2,120 formulas, zero errors
- Sheet 3 password-protected (no password), uses `_xlfn.TEXTJOIN`

### PWGC Toolkit (Product Working Group Committee)
- **Status:** Phase 1 complete
- 11-sheet Excel workbook, 95 formulas, zero errors
- Sheet 1 (PCN): 3 submission paths — New Product Launch / Change / Termination
- Sheets 2–10: 9 departmental review sheets (Risk, Compliance, Legal, Finance, IT/Digital, Ops/Transformation, ESG, Marketing, Strategy)
- Sheet 11: Auto-consolidating summary (Go / Conditional Go / No-Go / Incomplete)
- **Phase 3 pending:** Python triple-output generator (Word + PDF + PPTX)

---

## 7. PYTHON LIBRARIES (pip packages)

### Web framework
| Package | Use |
|---|---|
| `flask` | Web application framework, routing, blueprints |
| `waitress` | Windows-compatible production WSGI server |
| `werkzeug` | Secure file upload handling |
| `python-dotenv` | Load `.env` config files per environment |

### Excel / document processing
| Package | Use |
|---|---|
| `openpyxl` | Read/write .xlsx — Excel parser, PWGC, Resource Matrix |
| `pandas` | Advanced Excel/CSV analysis, data manipulation |
| `python-docx` | Generate .docx output (MoMs, status reports, manuals) |
| `md2docx` | Markdown → Word conversion ⚠️ runtime import bug |
| `markdown` | Markdown parsing — fix for md2docx tables ⚠️ pending install |

### PowerPoint generation
| Package | Use |
|---|---|
| `python-pptx` | Generate/edit .pptx — RAG slides, working group reports |
| `lxml` | Direct OOXML/XML manipulation for advanced PPTX |

### Integrations
| Package | Use |
|---|---|
| `requests` | HTTP client — Jira REST, Microsoft Graph API |
| `jira` | Official Jira Python SDK |
| `imaplib` | Built-in — IMAP email connection and folder scanning |

### Utilities
| Package | Use |
|---|---|
| `fuzzywuzzy` / `rapidfuzz` | Fuzzy name deduplication (working group reports) |
| `configparser` | INI file loading for per-project script configs |

---

## 8. EXTERNAL INTEGRATIONS

### Jira (Atlassian Cloud)
- URL: `atticabank.atlassian.net`
- Auth: REST API v2, Basic Auth (email + API token)
- Cloud ID: `2cc27d84-ef49-4cd4-930c-1b21bdc8abb0`
- Filter ID: `10258` — PMO all open projects
- Used by: all PMO scripts (CSV + REST) + ProjectHub Jira module

### Microsoft Graph API (MS Planner import)
- App registration: `PlannerImporter` (ID: `d4f89ef1-e8ef-4bfa-be24-af606cd03afc`)
- Auth: Client credentials flow
- Permissions needed: `Group.Read.All` · `Tasks.ReadWrite.All` · `Directory.Read.All`
- **Status: 🔴 Admin consent not yet granted — ServiceNow ticket pending**

### Microsoft 365 / SharePoint
- Used for: file storage, MS Planner (project tracking), MS Teams (meetings)
- MS Teams audio routed via Voicemeeter Banana → Transkriptor for transcription

### NotebookLM (Google)
- Use: MoM generation + status report briefs from meeting transcriptions
- Config: per-project `.ini` files (e.g. `notebooklm_config-en-pmo-1328.ini`)
- INI files are never restructured — many projects already configured
- Output naming: `MoM_PMO-XXXX_YYYY-MM-DD {meeting_title}.md/.docx`

### IMAP Email
- Protocol: IMAP over SSL port 993
- Used by: ProjectHub email_parser module
- Also: Voicemeeter → VB-Audio Virtual Cable → Transkriptor (meeting transcription pipeline)

---

## 9. AI ADOPTION PLAN (CrediaBank)

| Phase | Description | Status |
|---|---|---|
| Phase 1 | Claude Max 20x (personal, Jason) | ✅ Active |
| Phase 2 | Windows Server VM + Google Antigravity IDE + Airweave vector DB (Jira + SharePoint connectors) | 🔜 Planned |
| Phase 3 | Claude Team for 3–4 PMO users | 🔜 Planned |

---

## 10. OPEN ISSUES / BLOCKED ITEMS

| Item | Status | Action needed |
|---|---|---|
| `md2docx` runtime import failure | ⚠️ Bug | `pip install markdown --user` on dev machine |
| Microsoft Graph API admin consent | 🔴 Blocked | ServiceNow ticket → Global Admin grants consent in Azure AD |
| VM provisioning (UAT + PROD + Gitea) | 🔜 Pending | ServiceNow ticket to IT with VM spec |
| PWGC Phase 3 (Python triple output) | 🔜 Planned | Build Word + PDF + PPTX generator from PWGC Excel |
| ProjectHub Phase 2 (SQLite DB layer) | 🔜 Planned | Persist parsed results, user sessions |
| Working Group Reports Phase 2 | 🔜 Parked | Live Atlassian JQL via Cloud ID (XLSX fallback active) |

---

## 11. FOLDER STRUCTURE (current dev machine)

```
C:\Users\schizaia_p\
├── Downloads\
│   └── NotebookLM Automation\
│       ├── notebooklm_automation.py
│       ├── mp4_preprocessor.py
│       ├── notebooklm_config-en-pmo-XXXX.ini   (one per project)
│       └── Outputs\
└── PMO Scripts\
    ├── generate_phase_rag_golive_slides.py
    ├── generate_working_group_reports.py
    ├── resolve_jira_users.py
    ├── mpp_to_planner.py
    ├── Run_ALL.bat
    ├── [6 individual BATs]
    ├── PMO All Open Projects (Jira).csv
    ├── PMO_Completed_Projects_since_01_11_2025__Jira_.csv
    ├── Project_Status_Report_YYYY-MM-DD.pptx
    ├── Project_Status_Report_Extra_Slides.pptx
    └── Outputs_YYYY-MM-DD\
```

```
[ProjectHub repo — to be hosted on Gitea]
projecthub/
├── app.py
├── requirements.txt
├── .env.dev / .env.uat / .env.prod    ← never committed to Git
├── .gitignore
├── modules/
│   ├── __init__.py
│   ├── excel_parser.py
│   ├── jira_parser.py
│   └── email_parser.py
├── templates/
│   ├── dashboard.html
│   ├── excel_parser.html
│   ├── jira_parser.html
│   └── email_parser.html
├── static/
│   ├── css/
│   └── js/
├── uploads/          ← gitignored
└── data/             ← gitignored (SQLite DB goes here in Phase 2)
```

---

## 12. KEY CONVENTIONS & DECISIONS

- All script outputs go to `Outputs_YYYY-MM-DD/` subdirectory (auto-created)
- PPTX layout numbers (April 2026 template): 1=project slides, 4=PM separators, 5=footer
- `resolve_jira_users.py` exception: outputs to fixed `Resolved Jira Users/` folder
- Greek characters in attendee names: use `full_name` directly (no parsing)
- INI files for NotebookLM configs: never restructure, add sections only
- `pip install` always uses `--user` on dev machine (no admin rights)
- `.env` files never committed to Git — each VM has its own copy
- SQLite for Phase 1/2, PostgreSQL considered for Phase 3+ scaling
- Waitress (not Gunicorn) — Windows-native, no Cygwin required
- NSSM wraps Waitress as a Windows Service for auto-start and restart
