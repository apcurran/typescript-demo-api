import pgPromise from "pg-promise";

const pgp = pgPromise();

const url = process.env.DATABASE_URL;

if (!url) {
    throw new Error("DATABASE_URL is not set.");
}

export const db = pgp(url);
export { pgp };
