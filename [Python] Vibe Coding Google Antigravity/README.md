# 🐍 Antigravity Python Enterprise Bootstrap Template

Αυτός ο φάκελος περιέχει τα **πρότυπα αρχεία (Vault & Scaffolding)** για τη δημιουργία νέων Python Enterprise εφαρμογών (Windows Server 2022, Flask/FastAPI, Waitress WSGI, NSSM) με την αρχιτεκτονική Antigravity.

---

## **📂 Περιεχόμενα του Template**

Όταν ξεκινάς ένα νέο Python project, αντέγραψε τα αρχεία αυτού του φακέλου στη ρίζα (root) και μέσα στον φάκελο `.ai/` του νέου σου project:

### **1. Στη Ρίζα (Root) του Project**
* **`CLAUDE.md`** — Οδηγός για το Claude Code / AI Coding Agents με dev commands (`pytest`, `ruff check`, `mypy`), κανόνες εκτέλεσης και macro triggers.
* **`pyproject.toml`** — Προρυθμισμένα εργαλεία μηχανικού anti-drift: **Ruff** (linting & formatting), **Mypy** (strict static type checking), και **Pytest**.
* **`ProjectHub_Vault_Inventory.md`** — Πλήρες specification & software inventory αναφοράς για enterprise PMO εφαρμογές (Jira, Excel, Word, PPTX, Waitress, Windows Server).

### **2. Στο Φάκελο `.ai/` (The Vault)**
1. **`Antigravity_Master_Prompt.md`** — Ο Setup Agent για Python Enterprise.
2. **`CODER_GUIDELINES.md`** — Το Σύνταγμα του Python κώδικα (Dumb Controllers, Pure Use-Cases, Dependency Injection, Pydantic validation, Pathlib).
3. **`CONTEXT.md`** — Ενεργό context συνεδρίας και καταγραφή αποφάσεων.
4. **`TASKS.md`** — Ζωντανό task board για παρακολούθηση εργασιών.
5. **`.ai/adrs/`** — Φάκελος Architectural Decision Records (`ADR-000-template.md`, `ADR-001-flet-ui-layer.md`).
6. **`MODULE_FLET_UI.md`** — Η μεθοδολογία για desktop εφαρμογές με **Flet 1.0**: πότε επιλέγουμε Flet, δομή φακέλων, κανόνες F1–F10 (το UI δεν μπλοκάρει ποτέ, COM μέσα σε worker thread, `flet` MCP), testing, πακετάρισμα σε `.exe`, σύνδεση του `flet-mcp` και στους τρεις agents.

### **3. Στο Φάκελο `scaffolds/flet-desktop/` (προαιρετικό: μόνο για desktop UI)**
Έτοιμη, λειτουργική εφαρμογή-σκελετός Flet 1.0 (folder picker, progress bar, κουμπί Stop, αποθήκευση ρυθμίσεων στο `%LOCALAPPDATA%`). Αντέγραψε **το περιεχόμενο** του φακέλου στη ρίζα του νέου project και τρέξε:
* **`check.bat`**: στήνει το venv στην πρώτη εκτέλεση και τρέχει ruff format, ruff check, mypy strict και pytest.
* **`run.bat`**: ανοίγει την εφαρμογή.
* **`pack.bat`**: φτιάχνει `dist\<φάκελος>.exe` με `flet pack` (δεν χρειάζεται Flutter).

Περιλαμβάνει και `.mcp.json` με το `flet-mcp==1.0.0`, ώστε ο Claude Code να βλέπει το ακριβές API του Flet 1.0. Υλοποίηση αναφοράς: `E:\Dev\Image-Translation-Desktop-App`.

---

## **⚡ Βασικές Αρχές του Python Vault**

1. **Dumb Controllers (Routes):** Καμία επιχειρησιακή λογική ή SQL queries μέσα σε συναρτήσεις διαδρομών (Flask Blueprints).
2. **Pure Domain & Use-Cases:** Τα use-cases δέχονται υπηρεσίες (DB sessions, Jira clients) μέσω Dependency Injection.
3. **Pydantic Validation:** Κάθε εισερχόμενο αρχείο (Excel) ή API response επικυρώνεται με Pydantic v2 schemas.
4. **Windows Server & NSSM:** Εκτέλεση μέσω Waitress WSGI wrapper, συμβατή με Windows Services (NSSM).
5. **Desktop UI με Flet 1.0 (προαιρετικό):** Για εργαλεία ενός χρήστη με φόρμες και πρόοδο εκτέλεσης. Το UI δεν μπλοκάρει ποτέ: κάθε αργή εργασία τρέχει με `page.run_thread`. Κάθε API του Flet επιβεβαιώνεται πρώτα στο `flet` MCP. Οι mobile εφαρμογές με Firebase παραμένουν στο Node.js/Expo vault.
