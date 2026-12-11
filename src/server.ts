import express, { type NextFunction, type Request, type Response } from "express";

const app = express();
app.use(express.json());

const port = Number(process.env.PORT ?? 5000);
const server = app.listen(port, () => console.log(`Server listening on port, ${port}`));

process.on("SIGTERM", () => {
    server.close(); // close connection pool here later
});
