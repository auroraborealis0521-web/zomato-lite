// Creates the two tables and adds the starting data. Safe to run twice:
// if the tables already exist, it changes nothing.
import { readFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);

const statements = (file) =>
  readFileSync(new URL(`../db/${file}`, import.meta.url), "utf8")
    .replace(/^--.*$/gm, "")
    .split(";")
    .map((s) => s.trim())
    .filter(Boolean);

const [{ found }] = await sql`SELECT to_regclass('public.restaurants') IS NOT NULL AS found`;

if (found) {
  console.log("Tables already exist. Nothing changed.");
} else {
  const all = [...statements("schema.sql"), ...statements("seed.sql")];
  await sql.transaction(all.map((s) => sql.query(s)));
  console.log("Created tables and added starting data.");
}

console.log(await sql`SELECT * FROM restaurants ORDER BY id`);
console.log(await sql`SELECT * FROM reviews ORDER BY id`);
