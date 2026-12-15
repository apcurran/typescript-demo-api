import express, { type NextFunction, type Request, type Response } from "express";
import * as z from "zod";

import { router as usersRouter } from "./users/users.routes.ts";
import { pgp } from "./db.ts";

const app = express();
app.use(express.json());
app.use("/users", usersRouter);

// Express 5 sends errors from async handlers here
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (err instanceof z.ZodError) {
        return res.status(400).json({
            error: "Validation failed",
            details: z.flattenError(err),
        });
    }

    // 23505 = Postgres unique_violation (here, a duplicate email)
    if ((err as { code?: string }).code === "23505") {
        return res.status(409).json({ error: "Email already exists" });
    }

    console.error(err);

    return res.status(500).json({ error: "Internal server error" });
});

const port = Number(process.env.PORT ?? 5000);
const server = app.listen(port, () => console.log(`Server listening on port ${port}`));

process.on("SIGTERM", () => {
    server.close(() => pgp.end()); // close DB connection pool
});
