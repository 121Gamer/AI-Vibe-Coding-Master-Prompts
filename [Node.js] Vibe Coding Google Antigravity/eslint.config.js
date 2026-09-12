// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ["dist/*", ".expo/*", "app/*", "docs/*", "node_modules/*"],
  },
  {
    // Anti-Drift Rule #6: UI primitives are pure presentation — no business logic, no infra, no hooks.
    files: ["src/components/ui/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/use-cases/*", "@/services/*", "@/hooks/*"],
              message:
                "src/components/ui is pure UI. Move this component to components/domain if it needs use-cases, services or hooks.",
            },
          ],
        },
      ],
    },
  },
  {
    // Anti-Drift Rule #7: use-cases receive services via Dependency Injection, never import them directly.
    files: ["src/use-cases/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/services/*", "@/config/*"],
              message:
                "use-cases must stay pure: inject services as function arguments or constructor parameters (DI), do not import concrete service instances directly.",
            },
          ],
        },
      ],
    },
  },
]);
