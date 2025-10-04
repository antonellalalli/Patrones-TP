import { config } from "../../../config/config";
import { MarketData } from "../../../models/index";
import { PriceSimulationStrategy } from "../strategies/PriceSimulationStrategy";

export class DefaultPriceSimulationStrategy implements PriceSimulationStrategy {
  simulatePrice(currentPrice: number, marketData: MarketData): number {
    const randomChange = (Math.random() - 0.5) * 2;
    const volatilityFactor = config.market.volatilityFactor;
    const priceChange = currentPrice * randomChange * volatilityFactor;
    return Math.max(currentPrice + priceChange, 0.01);
  }
}
