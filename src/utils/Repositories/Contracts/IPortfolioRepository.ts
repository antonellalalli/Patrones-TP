import { Portfolio } from "../../../models";

export interface IPortfolioRepository {
  getPortfolioByUserId(userId: string): Portfolio | undefined;
  savePortfolio(portfolio: Portfolio): void;
  updatePortfolio(portfolio: Portfolio): void;
}
