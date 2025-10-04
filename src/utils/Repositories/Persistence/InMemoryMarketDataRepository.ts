import { MarketData } from "../../../models";
import { IMarketDataRepository } from "../Contracts/IMarketDataRepository";

export class InMemoryMarketDataRepository implements IMarketDataRepository {
  private marketData: Map<string, MarketData> = new Map();
  getAllMarketData(): MarketData[] {
    return Array.from(this.marketData.values());
  }

  getMarketDataBySymbol(symbol: string): MarketData | undefined {
    return this.marketData.get(symbol);
  }

  saveMarketData(data: MarketData): void {
    this.marketData.set(data.symbol, data);
  }

  updateMarketData(data: MarketData): void {
    this.marketData.set(data.symbol, data);
  }
}
