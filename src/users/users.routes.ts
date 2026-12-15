import { Router } from "express";

import * as users from "./users.repo.ts";
import { NewUserSchema, UserIdParamsSchema, UserUpdateSchema } from "./users.schema.ts";

export const router = Router();

router.get("/", async (_req, res) => {
    const data = await users.findAll();

    res.json(data);
});

router.get("/:id", async (req, res) => {
    const { id } = UserIdParamsSchema.parse(req.params);
    const user = await users.findById(id);

    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    return res.json(user);
});

router.post("/", async (req, res) => {
    const input = NewUserSchema.parse(req.body);
    const freshUser = await users.create(input);

    return res.status(201).json(freshUser);
});

router.patch("/:id", async (req, res) => {
    const { id } = UserIdParamsSchema.parse(req.params);
    const changes = UserUpdateSchema.parse(req.body);
    const user = await users.update(id, changes);

    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    return res.json(user);
});

router.delete("/:id", async (req, res) => {
    const { id } = UserIdParamsSchema.parse(req.params);
    const deletedCount = await users.remove(id);

    if (deletedCount === 0) {
        return res.status(404).json({ error: "User not found" });
    }

    return res.status(204).end();
});
