import express, { type Router, type Response, type Request } from "express";
import OrderService from "../services/order.service.ts";
import OrderController from "../controllers/order.controller.ts";

const router: Router = express.Router();
const orderService = new OrderService();
const orderController = new OrderController(orderService);

router.get("/", (req: Request, res: Response) =>
  orderController.getAllOrders(req, res)
);
router.post("/", (req: Request, res: Response) =>
  orderController.createOrder(req, res)
);
router.put("/status/:order_id", (req: Request, res: Response) =>
  orderController.updateOrderStatus(req, res)
);
router.delete("/:order_id", (req: Request, res: Response) =>
  orderController.deleteOrder(req, res)
);

export default router;
