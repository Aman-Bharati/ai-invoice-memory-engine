import Database from "better-sqlite3";

const db = new Database("memory.sqlite");

export function initDB() {
  db.exec(`
CREATE TABLE IF NOT EXISTS vendor_memory (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 vendor TEXT,
 ruleType TEXT,
 field TEXT,
 learnedValue TEXT,
 confidence REAL,
 successes INTEGER,
 failures INTEGER,
 lastSeen TEXT
);

CREATE TABLE IF NOT EXISTS correction_memory (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 vendor TEXT,
 field TEXT,
 fromValue TEXT,
 toValue TEXT,
 confidence REAL,
 occurrences INTEGER,
 lastSeen TEXT
);

CREATE TABLE IF NOT EXISTS resolution_memory (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 vendor TEXT,
 invoiceId TEXT,
 decision TEXT,
 confidenceImpact REAL,
 timestamp TEXT
);

CREATE TABLE IF NOT EXISTS invoice_fingerprint (
 vendor TEXT,
 invoiceNumber TEXT,
 invoiceDate TEXT
);
  `);
}

export default db;
