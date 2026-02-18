import express, { type Express, type Request, type Response } from "express";
import { createServer } from "http";
import ProductRoutes from "./routes/product.routes.ts";
import UserRoutes from "./routes/user.routes.ts";
import OrderRoutes from "./routes/order.routes.ts";

const app: Express = express();
const httpServer = createServer(app);
app.use(express.json());
app.use(express.static("public"));

app.use("/products", ProductRoutes);
app.use("/users", UserRoutes);
app.use("/orders", OrderRoutes);

app.get("/status", (req: Request, res: Response) => res.json({ status: "ok" }));

export { app, httpServer };
