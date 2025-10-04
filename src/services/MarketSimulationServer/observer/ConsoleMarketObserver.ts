import { MarketObserver } from "./MarketObserver";
import { MarketData } from "../../../models/index";

export class ConsoleMarketObserver implements MarketObserver {
  onMarketUpdate(updatedMarketData: MarketData): void {
    console.log(
      `[OBSERVER] ${
        updatedMarketData.symbol
      }: $${updatedMarketData.price.toFixed(2)}`
    );
  }
}
