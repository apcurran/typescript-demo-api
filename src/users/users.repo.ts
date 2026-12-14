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
