/**
 * Loads environment variables from a .env file before anything else runs.
 * Looks for .env in the current working directory and in the monorepo root
 * (two levels up from artifacts/api-server). Existing env vars are never
 * overwritten. Missing files are silently ignored.
 */
import fs from "node:fs";
import path from "node:path";

const candidates = [
  path.join(process.cwd(), ".env"),
  path.join(process.cwd(), "..", "..", ".env"),
];

for (const file of candidates) {
  if (fs.existsSync(file)) {
    process.loadEnvFile(file);
    break;
  }
}
