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
5. **`.ai/adrs/`** — Φάκελος Architectural Decision Records (`ADR-000-template.md`).

---

## **⚡ Βασικές Αρχές του Python Vault**

1. **Dumb Controllers (Routes):** Καμία επιχειρησιακή λογική ή SQL queries μέσα σε συναρτήσεις διαδρομών (Flask Blueprints).
2. **Pure Domain & Use-Cases:** Τα use-cases δέχονται υπηρεσίες (DB sessions, Jira clients) μέσω Dependency Injection.
3. **Pydantic Validation:** Κάθε εισερχόμενο αρχείο (Excel) ή API response επικυρώνεται με Pydantic v2 schemas.
4. **Windows Server & NSSM:** Εκτέλεση μέσω Waitress WSGI wrapper, συμβατή με Windows Services (NSSM).
