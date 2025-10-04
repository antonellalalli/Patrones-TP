import { DataTradingFacade } from "../../TradingService/DataTradingFacade";
import { AnalysisStrategy } from "./AnalysisStrategy";

export class TechnicalAnalysisStrategy implements AnalysisStrategy {
  constructor(private TradingFacade: DataTradingFacade) {}
  analyze(symbol: string): any {
    const marketData =
      this.TradingFacade.marketRepository.getMarketDataBySymbol(symbol);
    if (!marketData) throw new Error("Datos de mercado no encontrados");

    const sma20 = this.calculateSMA(marketData.price, 20);
    const sma50 = this.calculateSMA(marketData.price, 50);
    const rsi = this.calculateRSI();

    let signal: "buy" | "sell" | "hold" = "hold";
    if (marketData.price > sma20 && sma20 > sma50 && rsi < 70) signal = "buy";
    else if (marketData.price < sma20 && sma20 < sma50 && rsi > 30)
      signal = "sell";

    return {
      symbol,
      currentPrice: marketData.price,
      sma20,
      sma50,
      rsi,
      signal,
    };
  }

  private calculateSMA(price: number, periods: number): number {
    const variation = (Math.random() - 0.5) * 0.1;
    return price * (1 + variation);
  }

  private calculateRSI(): number {
    return 20 + Math.random() * 60;
  }
}
