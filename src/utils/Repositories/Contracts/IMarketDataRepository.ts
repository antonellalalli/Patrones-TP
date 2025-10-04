import { MarketData } from "../../../models";

export interface IMarketDataRepository {
  getAllMarketData(): MarketData[];

  getMarketDataBySymbol(symbol: string): MarketData | undefined;

  saveMarketData(data: MarketData): void;
  updateMarketData(data: MarketData): void;
}
