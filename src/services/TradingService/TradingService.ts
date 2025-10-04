import { Transaction } from "../../models";
import { BuyOrder } from "./BuyOrder";
import { OrderType } from "./enum";
import { SellOrder } from "./SellOrder";
import { DataTradingFacade } from "./DataTradingFacade";
export class TradingService {
  constructor(private TradingFacade: DataTradingFacade) {}
  async executeSellOrder(
    userId: string,
    symbol: string,
    quantity: number,
    type: OrderType.SELL
  ): Promise<Transaction> {
    const transaction = new SellOrder(this.TradingFacade);
    return transaction.OrderProcess(userId, symbol, quantity, type);
  }
  async executeBuyOrder(
    userId: string,
    symbol: string,
    quantity: number,
    type: OrderType.BUY
  ): Promise<Transaction> {
    const transaction = new BuyOrder(this.TradingFacade);
    return transaction.OrderProcess(userId, symbol, quantity, type);
  }

  getTransactionHistory(userId: string): Transaction[] {
    return this.TradingFacade.transactionRepository.getTransactionsByUserId(
      userId
    );
  }
}
