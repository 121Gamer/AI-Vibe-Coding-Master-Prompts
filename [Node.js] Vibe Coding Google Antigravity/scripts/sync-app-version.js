/**
 * Keeps app.json's `expo.version` in step with the version semantic-release just
 * computed. Called from the `prepare` step of @semantic-release/exec — see
 * `.releaserc.json` and `Release_Versioning.md`.
 *
 * Why this exists: @semantic-release/npm bumps package.json, but the RUNNING APP
 * reads `Constants.expoConfig.version`, which comes from app.json. Bumping only
 * package.json leaves the client reporting a stale version.
 *
 * Deliberately dependency-free (plain CJS, node built-ins only): this repo's
 * lockfile must not gain CI-only tooling. Rewrites the single `version` line in
 * place rather than JSON.parse/stringify, so Expo's key order and formatting survive.
 *
 * Usage:
 *   node scripts/sync-app-version.js 1.2.0
 */

const fs = require("fs");
const path = require("path");

const version = process.argv[2];

if (!version || !/^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/.test(version)) {
  console.error(`sync-app-version: expected a semver argument, got: ${version ?? "(nothing)"}`);
  process.exit(1);
}

const appJsonPath = path.join(__dirname, "..", "app.json");

if (!fs.existsSync(appJsonPath)) {
  console.warn("sync-app-version: app.json not found, skipping sync (web-only or non-Expo project).");
  process.exit(0);
}

const original = fs.readFileSync(appJsonPath, "utf8");

// The first `"version": "…"` inside the expo block. app.json typically has exactly one.
const pattern = /("version"\s*:\s*")[^"]*(")/;

if (!pattern.test(original)) {
  console.error('sync-app-version: no "version" key found in app.json — refusing to guess.');
  process.exit(1);
}

const updated = original.replace(pattern, `$1${version}$2`);
fs.writeFileSync(appJsonPath, updated);

// Read it back through the parser so a malformed write fails loudly
const parsed = JSON.parse(fs.readFileSync(appJsonPath, "utf8"));
if (parsed.expo?.version !== version) {
  console.error(
    `sync-app-version: wrote app.json but expo.version is "${parsed.expo?.version}", expected "${version}".`
  );
  process.exit(1);
}

console.log(`sync-app-version: app.json expo.version → ${version}`);
