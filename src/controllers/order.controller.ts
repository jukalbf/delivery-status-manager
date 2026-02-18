import type { Request, Response } from "express";
import type OrderService from "../services/order.service.ts";

class OrderController {
  private orderService: OrderService;

  constructor(orderService: OrderService) {
    this.orderService = orderService;
  }

  getAllOrders(req: Request, res: Response): Response {
    try {
      const allOrders = this.orderService.getAllOrders();

      return res.status(200).json(allOrders);
    } catch (err) {
      return res
        .status(500)
        .json({ message: "server error.", error: (err as Error).message });
    }
  }

  getOrderById(req: Request, res: Response): Response {
    try {
      const { order_id } = req.params;

      if (!order_id) throw new Error("order_id not provided.");

      const orderTarget = this.orderService.getOrderById(order_id as string);

      return res.status(200).json(orderTarget);
    } catch (err) {
      return res
        .status(500)
        .json({ message: "server error.", error: (err as Error).message });
    }
  }

  createOrder(req: Request, res: Response): Response {
    try {
      const { product_id, user_id, product_quantity } = req.body;

      if (!product_id || !user_id || !product_quantity)
        throw new Error("Required fields not provided.");

      const newOrder = this.orderService.createOrder({
        product_id,
        user_id,
        product_quantity,
      });

      return res
        .status(201)
        .json({ message: "Order successfully registered.", newOrder });
    } catch (err) {
      return res
        .status(500)
        .json({ message: "server error.", error: (err as Error).message });
    }
  }

  deleteOrder(req: Request, res: Response): Response {
    try {
      const { order_id } = req.params;

      if (!order_id) throw new Error("order_id not provided.");

      const deleteResponse = this.orderService.deleteOrder(order_id as string);

      return res.status(200).json({ message: deleteResponse });
    } catch (err) {
      return res
        .status(500)
        .json({ message: "server error.", error: (err as Error).message });
    }
  }
}

export default OrderController;
