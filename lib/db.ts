import { neon } from "@neondatabase/serverless";

// Connects only when a request arrives, using the secret from the environment.
export function db() {
  return neon(process.env.DATABASE_URL!);
}

// Postgres ids are whole numbers from 1 up to this limit.
export function isValidId(value: unknown): value is number {
  return Number.isInteger(value) && (value as number) > 0 && (value as number) <= 2147483647;
}
