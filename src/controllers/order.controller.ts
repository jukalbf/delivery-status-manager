import type { Request, Response } from "express";
import type OrderService from "../services/order.service.ts";
import { initSocket } from "../server.ts";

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

  createOrder(req: Request, res: Response): Response {
    try {
      const { user_id, product_id, product_quantity } = req.body;

      if (!user_id || !product_id || !product_quantity)
        return res.status(400).json({ message: "Fields missing." });

      const newOrder = this.orderService.createOrder({
        user_id,
        product_id,
        product_quantity,
      });

      return res
        .status(201)
        .json({ message: "Order successfully created.", newOrder });
    } catch (err) {
      return res
        .status(500)
        .json({ message: "server error.", error: (err as Error).message });
    }
  }

  deleteOrder(req: Request, res: Response): Response {
    try {
      const { order_id } = req.params;

      if (!order_id)
        return res.status(400).json({ message: "Fields missing." });

      const deleteResponse = this.orderService.deleteOrder(order_id as string);

      return res.status(200).json({ message: deleteResponse });
    } catch (err) {
      return res
        .status(500)
        .json({ message: "server error.", error: (err as Error).message });
    }
  }

  updateOrderStatus(req: Request, res: Response): Response {
    try {
      const { order_id } = req.params;

      if (!order_id)
        return res.status(400).json({ message: "Fields missing." });

      const updatedOrder = this.orderService.updateOrderStatus(
        order_id as string
      );

      return res.status(200).json(updatedOrder);
    } catch (err) {
      return res
        .status(500)
        .json({ message: "server error.", error: (err as Error).message });
    }
  }
}

export default OrderController;
