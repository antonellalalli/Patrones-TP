import { DataTradingFacade } from "../../TradingService/DataTradingFacade";
import { PortfolioCalculationStrategy } from "./PortfolioCalculationStrategy";

export class DefaultPortfolioCalculationStrategy
  implements PortfolioCalculationStrategy
{
  constructor(private TradingFacade: DataTradingFacade) {}
  recalculate(portfolio: any): void {
    let totalValue = 0;
    let totalInvested = 0;

    portfolio.holdings.forEach((holding: any) => {
      const asset = this.TradingFacade.assetRepository.getAssetBySymbol(
        holding.symbol
      );
      if (asset) {
        holding.currentValue = holding.quantity * asset.currentPrice;
        const invested = holding.quantity * holding.averagePrice;
        holding.totalReturn = holding.currentValue - invested;
        holding.percentageReturn =
          invested > 0 ? (holding.totalReturn / invested) * 100 : 0;

        totalValue += holding.currentValue;
        totalInvested += invested;
      }
    });

    portfolio.totalValue = totalValue;
    portfolio.totalInvested = totalInvested;
    portfolio.totalReturn = totalValue - totalInvested;
    portfolio.percentageReturn =
      totalInvested > 0 ? (portfolio.totalReturn / totalInvested) * 100 : 0;
    portfolio.lastUpdated = new Date();
  }
}
