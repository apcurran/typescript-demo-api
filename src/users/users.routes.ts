import { Router, type Request, type Response } from "express";
import * as users from "./users.repo.ts";
import type { NewUser } from "./users.schema.ts";

export const router = Router();

router.get("/", async (_req: Request, res: Response) => {
    const data = await users.findAll();

    res.json(data);
});

router.get("/:id", async (req: Request<{ id: string }>, res: Response) => {
    const user = await users.findById(Number(req.params.id));

    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    return res.json(user);
});

router.post("/", async (req: Request<{}, {}, Partial<NewUser>>, res: Response) => {
    const { name, email } = req.body ?? {};

    if (!name || !email) {
        return res.status(400).json({ error: "Name and email are required" });
    }

    const freshUser = await users.create({ name, email });

    return res.status(201).json(freshUser);
});

router.delete("/:id", async (req: Request<{ id: string }>, res: Response) => {
    const deletedCount = await users.remove(Number(req.params.id));

    if (deletedCount === 0) {
        return res.status(404).json({ error: "User not found" });
    }

    return res.status(204).end();
});
