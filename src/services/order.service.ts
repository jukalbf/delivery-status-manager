import { randomUUID } from "node:crypto";

interface IOrder {
  order_id?: string;
  product_id: string;
  user_id: string;
  product_quantity: number;
  order_status?: string;
}

class OrderService {
  private static orders: IOrder[] = [];

  getAllOrders() {
    return OrderService.orders;
  }

  getOrderById(order_id: string): IOrder {
    const orderTarget: IOrder | undefined = OrderService.orders.find(
      (order) => order.order_id === order_id
    );

    if (!orderTarget) throw new Error("Order not found.");

    return orderTarget;
  }

  createOrder(orderInfos: IOrder): IOrder {
    const { product_id, user_id, product_quantity } = orderInfos;

    const newOrder: IOrder = {
      order_id: randomUUID(),
      product_id,
      user_id,
      product_quantity,
      order_status: "ordered",
    };

    OrderService.orders.push(newOrder);

    return newOrder;
  }

  deleteOrder(order_id: string): string {
    const orderTarget: IOrder | undefined = OrderService.orders.find(
      (order) => order.order_id === order_id
    );

    if (!orderTarget) throw new Error("Order not found.");

    OrderService.orders.splice(1, OrderService.orders.indexOf(orderTarget));

    return "Order successfully deleted.";
  }
}

export default OrderService;
