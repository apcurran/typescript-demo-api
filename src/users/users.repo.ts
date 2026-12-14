import { db } from "../db.ts";

export type User = {
    id: number;
    name: string;
    email: string;
    created_at: Date;
};

export type NewUser = Pick<User, "name" | "email">;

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

export function remove(id: number): Promise<number> {
    return db.result("DELETE FROM users WHERE id = $1", [id], (r) => r.rowCount);
}
