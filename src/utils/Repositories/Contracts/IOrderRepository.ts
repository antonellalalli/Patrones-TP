import { Order } from "../../../models";

export interface IOrderRepository {
  addOrder(order: Order): void;
  getOrdersByUserId(userId: string): Order[];
  updateOrder(order: Order): void;
}
