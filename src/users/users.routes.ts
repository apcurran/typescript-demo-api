import { Router, type Request, type Response } from "express";
import * as users from "./users.repo.ts";
import type { NewUser } from "./users.repo.ts";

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
