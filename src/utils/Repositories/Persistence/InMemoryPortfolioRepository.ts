import { Portfolio } from "../../../models";
import { IPortfolioRepository } from "../Contracts/IPortfolioRepository";

export class InMemoryPortfolioRepository implements IPortfolioRepository {
  private portfolios: Map<string, Portfolio> = new Map();

  getPortfolioByUserId(userId: string): Portfolio | undefined {
    return this.portfolios.get(userId);
  }
  savePortfolio(portfolio: Portfolio): void {
    const UserId = portfolio.userId;
    this.portfolios.set(UserId, portfolio);
  }

  updatePortfolio(portfolio: Portfolio): void {
    this.portfolios.set(portfolio.userId, portfolio);
  }
}
