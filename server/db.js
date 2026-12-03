// Tiny JSON-file database. Everything lives in memory and is flushed to disk
// shortly after each change. Delete server/data/db.json to reseed.
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createSeed } from './seed.js';

const DB_FILE = process.env.DB_FILE || join(dirname(fileURLToPath(import.meta.url)), 'data', 'db.json');

function persist(data) {
  mkdirSync(dirname(DB_FILE), { recursive: true });
  const tmp = `${DB_FILE}.tmp`;
  writeFileSync(tmp, JSON.stringify(data, null, 2));
  renameSync(tmp, DB_FILE);
}

function load() {
  if (existsSync(DB_FILE)) return JSON.parse(readFileSync(DB_FILE, 'utf8'));
  const data = createSeed();
  persist(data);
  console.log(`Seeded new database at ${DB_FILE}`);
  return data;
}

export const db = load();

let timer;
export function save() {
  clearTimeout(timer);
  timer = setTimeout(() => persist(db), 50);
}

export const nextId = (list) => list.reduce((m, x) => Math.max(m, x.id), 0) + 1;
export const nextOrderId = () => `CM${db.orders.reduce((m, o) => Math.max(m, Number(o.id.slice(2))), 10000) + 1}`;
