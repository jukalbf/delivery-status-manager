import { randomUUID } from "node:crypto";

interface IOrder {
  order_id: string;
  user_id: string;
  product_id: string;
  product_quantity: number;
  order_status: string;
}

interface IOrderCreate extends Omit<IOrder, "order_id" | "order_status"> {}

class OrderService {
  private static orders: IOrder[] = [];

  getAllOrders(): IOrder[] {
    return OrderService.orders;
  }

  createOrder(newOrderInfos: IOrderCreate): IOrder {
    const { user_id, product_quantity, product_id } = newOrderInfos;

    const newOrder: IOrder = {
      user_id,
      order_status: "ordered",
      product_quantity,
      product_id,
      order_id: randomUUID(),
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

    return `Order ${orderTarget.order_id} successfully deleted.`;
  }

  updateOrderStatus(order_id: string): string {
    const orderTarget = OrderService.orders.find(
      (order) => order.order_id === order_id
    );

    if (!orderTarget) throw new Error("Order not found.");

    const actualStatus = orderTarget.order_status;

    if (actualStatus === "ordered") orderTarget.order_status = "shipped";
    if (actualStatus === "shipped") orderTarget.order_status = "deliveder";
    if (actualStatus === "delivered")
      throw new Error("This order was already delivered.");

    return `Order status changed to ${orderTarget.order_status}`;
  }
}

export default OrderService;
