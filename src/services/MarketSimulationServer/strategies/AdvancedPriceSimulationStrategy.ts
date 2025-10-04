import { MarketData } from "../../../models/index";
import { PriceSimulationStrategy } from "../strategies/PriceSimulationStrategy";

export class AdvancedPriceSimulationStrategy
  implements PriceSimulationStrategy
{
  simulatePrice(currentPrice: number, marketData: MarketData): number {
    const baseChange = (Math.random() - 0.5) * 2;
    const trendFactor = marketData.changePercent > 0 ? 1.05 : 0.95;
    const volumeFactor = Math.log10(marketData.volume + 1) * 0.001;

    const priceChange =
      currentPrice * (baseChange * 0.01 + volumeFactor) * trendFactor;
    return Math.max(currentPrice + priceChange, 0.01);
  }
}
