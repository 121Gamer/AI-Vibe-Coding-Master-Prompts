# **🏛️ Python Architecture Guidelines & AI Constitution**

**STATUS:** MANDATORY  
**CONTEXT:** Staff Level Python Engineer working on an Enterprise Web & Automation Application (Windows Server, Flask/FastAPI, Clean Architecture).  
**MISSION:** Prevent "AI Drift" (logic contamination in web routes, untyped spaghetti, and fragile mocking). Optimize for testability, auditability, and long-term maintainability.

---

## **1. 🛠️ CORE PYTHON STACK (Non-Negotiable)**

* **Runtime:** Python 3.11 or 3.12 (64-bit).
* **Environment Tool:** `uv` or standard venv stored in centralized external path (avoiding OneDrive sync overhead).
* **Web Framework:** Flask (Modular Blueprints) or FastAPI.
* **WSGI Production Server:** Waitress (Windows Server native, NSSM service wrapper).
* **Validation & Schemas:** Pydantic v2 (Runtime validation for all external boundaries).
* **Database & Persistence:** SQLite (WAL mode) / PostgreSQL via SQLAlchemy Core/ORM with Repository Pattern.
* **Document Engines:** `openpyxl` (Excel), `python-pptx` (PowerPoint), `python-docx` (Word).
* **Code Quality & Testing:** Ruff (Linter & Formatter), Mypy (Type Checking), Pytest.

---

## **2. 📂 DIRECTORY STRUCTURE & INTENT**

```
src/
├── web/                  # CONTROLLERS / BLUEPRINTS ONLY.
│   ├── blueprints/       # Route handlers (e.g. excel_bp.py, jira_bp.py)
│   ├── templates/        # Jinja2 HTML templates
│   └── static/           # CSS, JS, assets
│                         # ❌ NO raw SQL or document generation logic here.
│
├── use_cases/            # APPLICATION LOGIC (The "Brain").
│   ├── parse_excel.py    # Pure Python transformations & business rules
│   ├── sync_jira.py      # Jira workflow execution
│   └── export_pptx.py    # Slide generator coordination
│                         # ✅ Receive adapters via Dependency Injection.
│
├── domain/               # CORE ENTITIES & MODELS.
│   ├── models.py         # Pure dataclasses / Pydantic models
│   └── enums.py          # Status enums (RAG, ProjectPhase, Roles)
│
├── adapters/             # INFRASTRUCTURE & EXTERNAL CLIENTS.
│   ├── db/               # SQLAlchemy repositories, migrations
│   ├── jira_client.py    # Atlassian REST API wrapper
│   └── office/           # PPTX/XLSX builder implementations
│
└── shared/               # SHARED UTILITIES.
    ├── logging.py        # Structured logging
    ├── paths.py          # Windows pathlib helpers (UNC & drive paths)
    └── errors.py         # Domain-specific exceptions
```

---

## **3. 🚫 THE "ANTI-DRIFT" RULES**

### **Rule #1: Controllers are "Dumb"**
Route functions strictly handle HTTP: parse request parameters, validate with Pydantic, invoke a use-case function, and return HTML or JSON. They never query databases or generate slides directly.

### **Rule #2: Pure Domain & Use-Case Layer**
Code inside `src/use_cases/` and `src/domain/` must never import Flask `request`, `session`, or specific database connections directly.

### **Rule #3: Dependency Injection (DI)**
Adapters (database sessions, Jira clients, email servers) must be passed into use-case functions as arguments.
* In production: Flask dependency factory passes real adapters.
* In tests: Pytest passes in-memory fakes. Zero fragile `unittest.mock.patch` that breaks on renaming.

### **Rule #4: Boundary Validation with Pydantic**
Never trust external files or API responses. Validate Excel rows, Jira JSON payloads, and user inputs through strict Pydantic schemas.

### **Rule #5: Windows Path Handling**
Never concatenate paths with strings (`/` or `\`). Always use `pathlib.Path` to ensure cross-platform and Windows Server 2022 compatibility.

### **Rule #6: Mechanical Anti-Drift (Ruff & Mypy)**
* Every PR and commit must pass `ruff check .` and `mypy src/`.
* Disallow untyped function definitions in all new code (`disallow_untyped_defs = true`).

### **Rule #7: Safe Database Transactions**
All database operations must be wrapped in atomic transaction contexts. Avoid long-running locks in SQLite.

### **Rule #8: Conventional Commits (The Version Contract)**
All commits follow Conventional Commits (`feat:`, `fix:`, `chore:`). Version numbers are derived, never hand-edited.

---

## **4. 🤖 AI BEHAVIORAL INSTRUCTIONS (KARPATHY PRINCIPLES)**

1. **Think Before Coding:** Explicitly state assumptions about file formats, encoding (EN+EL greek characters), and API limits before modifying code.
2. **Surgical Changes:** Modify only the necessary functions or files. Match the existing codebase style.
3. **Simplicity First:** Write readable, idiomatic Python. Avoid premature abstraction layers for one-off tasks.
4. **Goal-Driven Testing:** Every use-case must have an accompanying unit test in `tests/` with verifiable assertions.
