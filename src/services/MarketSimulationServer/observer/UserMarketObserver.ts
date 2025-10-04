import { MarketObserver } from "./MarketObserver";
import { MarketData } from "../../../models/index";

export class UserMarketObserver implements MarketObserver {
  constructor(private userId: string) {}

  onMarketUpdate(updatedMarketData: MarketData): void {
    console.log(
      `Usuario ${this.userId} notificado: ${
        updatedMarketData.symbol
      } → $${updatedMarketData.price.toFixed(2)}`
    );
  }
}
