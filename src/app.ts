import express, { type Express, type Request, type Response } from "express";
import { createServer } from "http";

const app: Express = express();
const server = createServer(app);
app.use(express.json());
app.use(express.static("public"));

app.get("/status", (req: Request, res: Response) => res.json({ status: "ok" }));

export { app, server };
