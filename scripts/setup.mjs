import { randomBytes } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";

const template = await readFile(new URL("../.env.example", import.meta.url), "utf8");
const env = template.replace(/^BETTER_AUTH_SECRET=.*$/m, () => {
  return `BETTER_AUTH_SECRET=${randomBytes(32).toString("base64")}`;
});
if (env === template) {
  throw new Error("Missing BETTER_AUTH_SECRET assignment in .env.example");
}

try {
  await writeFile(new URL("../.env", import.meta.url), env, { flag: "wx", mode: 0o600 });
  console.log("Created .env. Set DATABASE_URL to your development database.");
} catch (error) {
  if (error.code !== "EEXIST") throw error;
  console.log(".env already exists. Keeping its contents.");
}
