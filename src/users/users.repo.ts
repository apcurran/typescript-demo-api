import { db, pgp } from "../db.ts";
// input types come from Zod schemas
import type { NewUser, UserUpdate } from "./users.schema.ts";

export type User = {
    id: number;
    name: string;
    email: string;
    created_at: Date;
};

export function findAll(): Promise<User[]> {
    return db.any<User>("SELECT * FROM users ORDER BY id");
}

export function findById(id: number): Promise<User | null> {
    return db.oneOrNone<User>("SELECT * FROM users WHERE id = $1", [id]);
}

export function create(input: NewUser): Promise<User> {
    return db.one<User>(
        `
            INSERT INTO users
                (name, email)
            VALUES
                ($<name>, $<email>)
            RETURNING *
        `,
        input,
    );
}

export function update(id: number, changes: UserUpdate): Promise<User | null> {
    const columns = Object.keys(changes);
    // schema requires at least one field (safety net)
    if (columns.length === 0) {
        return findById(id);
    }

    const query =
        pgp.helpers.update(changes, columns, "users") +
        pgp.as.format(" WHERE id = $1 RETURNING *", [id]);

    return db.oneOrNone<User>(query);
}

export function remove(id: number): Promise<number> {
    return db.result("DELETE FROM users WHERE id = $1", [id], (r) => r.rowCount);
}
