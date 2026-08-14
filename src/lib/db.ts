import path from "node:path";
import fs from "node:fs";
import os from "node:os";
import Database from "better-sqlite3";

// Vercel's serverless functions have a read-only filesystem except /tmp.
// Writes there are ephemeral (reset on cold start, not shared across instances) —
// fine for a lightweight log since the real record of a submission is the
// notification email sent in mailer.ts, not this database.
const dataDir = process.env.VERCEL ? path.join(os.tmpdir(), "portfolio-data") : path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const db = new Database(path.join(dataDir, "app.db"));
db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS project_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT NOT NULL,
    project_type TEXT NOT NULL,
    budget TEXT,
    timeline TEXT,
    description TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

// Migration: add proposal_filename to project_requests if it doesn't exist yet
// (the table may already exist from before PDF proposal uploads were added).
const projectRequestColumns = db.prepare(`PRAGMA table_info(project_requests)`).all() as { name: string }[];
if (!projectRequestColumns.some((c) => c.name === "proposal_filename")) {
  db.exec(`ALTER TABLE project_requests ADD COLUMN proposal_filename TEXT`);
}

export interface ContactInput {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

export interface ProjectRequestInput {
  firstName: string;
  lastName: string;
  email: string;
  projectType: string;
  budget?: string;
  timeline?: string;
  description: string;
  proposalFilename?: string;
}

export function insertContact(input: ContactInput) {
  const stmt = db.prepare(
    `INSERT INTO contacts (first_name, last_name, email, message) VALUES (@firstName, @lastName, @email, @message)`
  );
  return stmt.run(input);
}

export function insertProjectRequest(input: ProjectRequestInput) {
  const stmt = db.prepare(
    `INSERT INTO project_requests (first_name, last_name, email, project_type, budget, timeline, description, proposal_filename)
     VALUES (@firstName, @lastName, @email, @projectType, @budget, @timeline, @description, @proposalFilename)`
  );
  return stmt.run({ budget: null, timeline: null, proposalFilename: null, ...input });
}

export default db;
