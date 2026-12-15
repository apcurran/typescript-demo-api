import { randomInt } from "node:crypto";

import { db, pgp } from "./db.ts";
import type { NewUser } from "./users/users.schema.ts";

const SEED_COUNT = 5;

const firstNames = [
    "Ada",
    "Grace",
    "Linus",
    "Margaret",
    "Alan",
    "Barbara",
    "Dennis",
    "Katherine",
    "Ken",
    "Radia",
];
const lastNames = [
    "Lovelace",
    "Hopper",
    "Torvalds",
    "Hamilton",
    "Turing",
    "Liskov",
    "Ritchie",
    "Johnson",
    "Thompson",
    "Perlman",
];
const domains = ["example.com", "example.org", "example.net"];

function pick<T>(items: readonly T[]): T {
    return items[randomInt(items.length)]!;
}

function makeUser(): NewUser {
    const first = pick(firstNames);
    const last = pick(lastNames);
    // Random suffix keeps emails unique (the column has a UNIQUE constraint)
    const suffix = randomInt(10_000, 100_000);

    return {
        name: `${first} ${last}`,
        email: `${first}.${last}${suffix}@${pick(domains)}`.toLowerCase(),
    };
}

// Reusable column set: pg-promise builds one multi-row INSERT from it
const userColumns = new pgp.helpers.ColumnSet(["name", "email"], { table: "users" });

async function seed(): Promise<void> {
    const users = Array.from({ length: SEED_COUNT }, makeUser);

    // One query for all rows; skip any row whose email already exists
    const sql = `${pgp.helpers.insert(users, userColumns)} ON CONFLICT (email) DO NOTHING RETURNING id, name, email`;

    const inserted = await db.any(sql);
    console.log(`Inserted ${inserted.length} of ${SEED_COUNT} users:`);
    console.table(inserted);
}

try {
    await seed();
} catch (err) {
    console.error("Seeding failed:", err);
    process.exitCode = 1;
} finally {
    // Close the connection pool so the process can exit
    pgp.end();
}
