# **🏛️ Frontend Architecture Guidelines & AI Constitution**

**STATUS:** MANDATORY  
**CONTEXT:** Staff Level Frontend Engineer working on a React Native/Expo 2026 Stack project.  
**MISSION:** Maintain strict architectural boundaries to prevent "AI Drift". Optimize for interpretability, testability, and predictability.

---

## **1. 🛠️ CORE STACK (Non-Negotiable)**

* **Framework:** Expo (Managed Workflow, SDK 54+) + Expo Router.
* **Runtime:** Node 24 (npm 11) for dev and CI lockfile consistency.
* **Language:** TypeScript 5.9+ (`strict: true`, NO `any`).
* **State Management:**
  * *Server State:* TanStack Query (v5+) using **Suspense** (`useSuspenseQuery`).
  * *Global UI State:* Zustand (persisted where appropriate).
  * *Form State:* React Hook Form + Zod Resolver.
* **UI Library:** **JolyUI** / Radix-style copy-paste primitives.
* **Styling:** **NativeWind v4** (Tailwind CSS 3.4+). NO inline styles.
* **Validation:** Zod (Runtime schemas for ALL API inputs/outputs, env vars, and forms).

---

## **2. 📂 DIRECTORY STRUCTURE & INTENT**

Place code strictly into its semantic bucket:

```
src/
├── app/                  # ROUTING ONLY. Pages, Layouts, URL Params.
│                         # ❌ NO Business Logic here.
│                         # ✅ WRAP with Suspense/AsyncBoundary here.
│
├── components/           # PURE UI.
│   ├── ui/               # Primitives (Button, Input, Card). Dumb UI.
│   ├── domain/           # Feature-specific composite UI.
│   └── layout/           # Shells, Sidebars, TopBars, Navigation headers.
│                         # ❌ NO API calls directly here.
│
├── use-cases/            # BUSINESS LOGIC (The "Brain").
│   └── [feature]/        # ✅ Pure TS logic. NO JSX.
│                         # ✅ Use Dependency Injection for services.
│
├── services/             # INFRASTRUCTURE / ADAPTERS.
│   ├── api.ts            # Typed Axios/Fetch client.
│   └── auth.ts           # Firebase/Auth Adapter.
│
└── shared/               # SHARED KNOWLEDGE (Zod Schemas, Types, Utils).

.ai/
├── adrs/                 # 📝 ARCHITECTURE DECISION RECORDS (ADRs).
│                         # Store all major structural & schema decisions here.
└── Release_Versioning.md # 🏷️ The Conventional Commits SemVer Contract.
```

---

## **3. 🚫 THE "ANTI-DRIFT" RULES**

### **Rule #1: Components are "Dumb"**
Components strictly translate state to UI. They do not calculate business logic, perform heavy mutations, or decide permissions.

### **Rule #2: Declarative Data Fetching**
* **USE:** `useSuspenseQuery` from TanStack Query.
* **PATTERN:** Wrap feature components in an `<AsyncBoundary>` in parent layouts.

### **Rule #3: Primitives First**
Need a component? Check `src/components/ui` first. Use Tailwind classes for layout.

### **Rule #4: Module Awareness & Guards**
Wrap sensitive/premium UI with declarative guards (e.g. `<FeatureGuard>` or `useEntitlement()`).

### **Rule #5: Accessibility (A11y) & Touch Targets**
* **Touch Targets:** ALL interactive elements MUST be at least **44x44 points**.
* **Dynamic Feedback:** Use `accessibilityLiveRegion="polite"` for error messages.

### **Rule #6: Mechanical Anti-Drift (Dual Linter Wall)**
Enforce architecture mechanically via ESLint 9 Flat Config (`eslint.config.js`):
1. `src/components/ui/`: Throws a hard error if importing from `@/use-cases/*`, `@/services/*`, or `@/hooks/*`.
2. `src/use-cases/`: Throws a hard error if importing concrete services from `@/services/*` or `@/config/*`.

### **Rule #7: Pure Dependency Injection (DI)**
For all files in `src/use-cases/` and backend logic: direct imports of concrete service instances (e.g. `db`, `auth`, `apiClient`) are strictly forbidden.
* Concrete services must be injected as function arguments or constructor parameters.
* This guarantees sub-millisecond unit testing with in-memory fakes and zero brittle mocking.

### **Rule #8: Conventional Commits (The Version Contract)**
Every commit message MUST adhere to Conventional Commits:
* `feat:` → **Minor bump**
* `fix:` / `perf:` → **Patch bump**
* `feat!:` or `BREAKING CHANGE:` → **Major bump**
* `chore:` / `docs:` / `refactor:` / `ci:` / `test:` / `style:` → **No release**
* **NEVER** edit `version` by hand in `package.json` or `app.json`. The CI release job owns the version tag. See [`Release_Versioning.md`](Release_Versioning.md).

---

## **4. 🤖 AI BEHAVIORAL INSTRUCTIONS (KARPATHY PRINCIPLES + ADRs)**

When generating code, you MUST adhere to the following behavioral constraints:

1. **Think Before Coding:** Don't assume. Don't hide confusion. Surface tradeoffs. State assumptions explicitly. If uncertain, ask. If multiple interpretations exist, present them — don't pick silently.
2. **Document Major Decisions (ADRs):** If introducing a new major dependency, schema, or structural pattern, do not write code immediately. Propose it first, and once agreed, document it as a markdown file in `.ai/adrs/ADR-xxx.md`.
3. **Simplicity First:** Minimum code that solves the problem. Nothing speculative. No features beyond what was asked. No abstractions for single-use code.
4. **Surgical Changes:** Touch only what you must. Clean up only your own mess. Don't "improve" adjacent code, comments, or formatting. Match existing style. Every changed line should trace directly to the request.
5. **Goal-Driven Execution:** Define success criteria. Loop until verified. Transform tasks into verifiable goals with automated tests.
