# ⚡ Antigravity AI Vibe Coding — Master Prompts & Architecture Vaults

> **Κεντρικό Αποθετήριο Προτύπων, Μηχανικών Guardrails & Master Prompts για Zero-Drift Vibe Coding.**

🌐 **Visual Portal:** Ανοίξτε το αρχείο [`AI-Vibe-Coding-Master-Prompts-README.html`](AI-Vibe-Coding-Master-Prompts-README.html) σε οποιονδήποτε browser για το πλήρες διαδραστικό dark-mode dashboard, stack switcher και εργαλεία άμεσης αντιγραφής εντολών.

---

## 🏛️ Οι Τρεις Πυλώνες της Αρχιτεκτονικής Antigravity

1. **Mechanical Guardrails (Μηχανικά Τείχη):**
   * **ESLint 9 Flat Config (`eslint.config.js`):** Αυστηρό `no-restricted-imports` — απαγορεύει business logic στο UI (`src/components/ui/`) και επιβάλλει **Pure Dependency Injection** στα use-cases.
   * **Runtime Validation:** Υποχρεωτικό **Zod** σε όλα τα API inputs/outputs και forms.
   * **CI Honesty Gate:** Εκτέλεση όλων των test σουιτών πριν από οποιοδήποτε deployment.

2. **Behavioral Guardrails (Συμπεριφορικοί Κανόνες - Karpathy Principles):**
   * **Think Before Coding:** Ρητή διατύπωση υποθέσεων και έλεγχος trade-offs.
   * **Surgical Changes:** Επεξεργασία αυστηρά των απαραίτητων γραμμών κώδικα χωρίς περιττές "βελτιώσεις" σε γύρω αρχεία.
   * **Simplicity First:** Ο απλούστερος κώδικας που επιλύει το πρόβλημα, χωρίς speculative abstractions.

3. **Cognitive & Meta-Memory (Γνωστική Μνήμη & AI Fleet Συνέχεια — Dual-Layer):**
   * **Επίπεδο 1: In-Repo Vault (`.ai/`):**
     * **.ai/ Vault:** Το κεντρικό αρχιτεκτονικό σπίτι (`CODER_GUIDELINES.md`, `CONTEXT.md`, `TASKS.md`).
     * **Architecture Decision Records (`.ai/adrs/`):** Καταγραφή κάθε κρίσιμης απόφασης πριν την υλοποίηση.
     * **SigMap MCP Integration:** Συμπιεσμένα code signatures με 92% token reduction και κανόνα "Ask-First".
     * **Release Versioning Contract (`Release_Versioning.md`):** Παραγωγή SemVer αποκλειστικά από Conventional Commits (`feat:`, `fix:`) μέσω GitHub Actions.
   * **Επίπεδο 2: AI Fleet Meta-Memory (Global Shared Brain):**
     * **Meta-Memory MCP Integration:** Σύνδεση με το κεντρικό Shared Brain του AI Fleet (`https://meta.axionize.com/mcp`).
     * **Cross-Agent Handoffs:** Συγχρονισμός και ανταλλαγή σκυτάλης με τον **Δαίδαλο (Claude Code)** και τον **Hermes** μέσω `read_conversation` & `log_conversation`.
     * **Dev Project Registry:** Ενιαία χαρτογράφηση projects, paths ανά workstation (Desktop/Laptop) και πρόληψη drift.
     * **Cross-Project Patterns & Memories:** Αποθήκευση επαναχρησιμοποιήσιμων patterns (`store_memory`) σε όλο το AI Fleet.

---

## 📂 Διαθέσιμα Blueprints & Vaults

| Φάκελος | Περιγραφή | Τεχνολογίες |
|---|---|---|
| [`The Vault (Agnostic of Stack).md`](The%20Vault%20%28Agnostic%20of%20Stack%29.md) | **Agnostic Core Blueprint** | Ανεξάρτητο τεχνολογίας — το βασικό schema για κάθε `.ai/` φάκελο |
| [`[Node.js] Vibe Coding Google Antigravity/`]([Node.js]%20Vibe%20Coding%20Google%20Antigravity/) | **Mobile & Web 2026 Template** | Expo SDK 54, React 19, Node 24, Zustand 5, TanStack Query 5, NativeWind v4, Firebase |
| [`[Python] Vibe Coding Google Antigravity/`]([Python]%20Vibe%20Coding%20Google%20Antigravity/) | **Enterprise Backend & Automation** | Python 3.11/3.12, Flask, Waitress WSGI, NSSM, Windows Server 2022, SQLite, Excel/Jira/IMAP parsers · προαιρετικό desktop UI με **Flet 1.0** (`.ai/MODULE_FLET_UI.md`, `scaffolds/flet-desktop/`) |
| [`External Recipes & Playbooks/`](External%20Recipes%20&%20Playbooks/) | **Community Recipes & Playbooks** | Εξωτερικές μεθοδολογίες για μελέτη & cross-pollination (π.χ. JS Mastery / Ghost AI 6-File Context) |

---

## ⚡ Βασικές Εντολές Macro

* **`/init`** — Διαβάζει σιωπηλά το Vault (`.ai/`), ανακτά πρόσφατα νέα & project context από τη Meta-Memory (`read_conversation`, `get_context`), επιβεβαιώνει τους κανόνες και δηλώνει ετοιμότητα.
* **`/check-drift`** — Ελέγχει μηχανικά τον κώδικα για παραβιάσεις ορίων (π.χ. διαρροή logic στο UI).
* **`/finish`** — Αυτόματο macro κλεισίματος συνεδρίας: ενημερώνει `CONTEXT.md` & `TASKS.md`, ανανεώνει το SigMap index, εκτελεί `git commit` & `git push`, και καταγράφει το handoff στο AI Fleet Log (`log_conversation`).

---

## 🚀 Πώς να Ξεκινήσετε Νέο Project

1. Επιλέξτε το επιθυμητό stack (π.χ. `[Node.js]` ή `[Python]`).
2. Αντιγράψτε τα αρχεία του φακέλου στη ρίζα του νέου σας project.
3. Βεβαιωθείτε ότι ο φάκελος `.ai/` περιέχει τα `CONTEXT.md` και `TASKS.md`.
4. Εκτελέστε `/init` στο chat του AI Coding Agent (Claude Code / Antigravity / Cursor / Windsurf) και ξεκινήστε το Vibe Coding!
