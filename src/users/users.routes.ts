import { Router, type Request, type Response } from "express";
import * as users from "./users.repo.ts";
import type { NewUser } from "./users.repo.ts";

export const router = Router();

router.get("/", async (_req: Request, res: Response) => {
    const data = await users.findAll();

    res.json(data);
});
