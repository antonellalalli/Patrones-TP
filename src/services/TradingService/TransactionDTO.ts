import { User } from "../../models";
import { OrderType } from "./enum";

export interface TransactionDTO {
  user: User;
  symbol: string;
  quantity: number;
  type: OrderType;
  calculatedValues: {
    executionPrice: number;
    fees: number;
    totalCost: number;
  };
}
