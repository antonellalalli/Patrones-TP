import { Portfolio } from "../../../models/index";
import { PortfolioCalculationStrategy } from "./PortfolioCalculationStrategy";
import { DefaultPortfolioCalculationStrategy } from "./DefaultPortfolioCalculationStrategy";
import { DataTradingFacade } from "../../TradingService/DataTradingFacade";

export class PortfolioService {
  private calculationStrategy: PortfolioCalculationStrategy;
  private dataFacade: DataTradingFacade;
  constructor(
    dataFacade: DataTradingFacade,
    strategy?: PortfolioCalculationStrategy
  ) {
    this.calculationStrategy =
      strategy || new DefaultPortfolioCalculationStrategy(dataFacade);
    this.dataFacade = dataFacade;
  }

  setCalculationStrategy(strategy: PortfolioCalculationStrategy) {
    this.calculationStrategy = strategy;
  }

  updateAllPortfolios(): void {
    const allUsers = [
      this.dataFacade.userRepository.getUserById("demo_user"),
      this.dataFacade.userRepository.getUserById("admin_user"),
      this.dataFacade.userRepository.getUserById("trader_user"),
    ].filter((user) => user !== undefined);

    allUsers.forEach((user) => {
      if (user) {
        const portfolio: Portfolio | undefined =
          this.dataFacade.portfolioRepository.getPortfolioByUserId(user.id);
        if (portfolio && portfolio.holdings.length > 0) {
          this.calculationStrategy.recalculate(portfolio);
          this.dataFacade.portfolioRepository.updatePortfolio(portfolio);
        }
      }
    });
  }
}
