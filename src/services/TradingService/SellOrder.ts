import { PortfolioHolding, User } from "../../models";
import { TemplateOrder } from "./TemplateOrder";
import { TransactionDTO } from "./TransactionDTO";
export class SellOrder extends TemplateOrder {
  protected validate(dto: TransactionDTO): void {
    const { user, symbol, quantity } = dto;
    const portfolio =
      this.TradingContext.portfolioRepository.getPortfolioByUserId(user.id);
    const holding = portfolio?.holdings.find(
      (h: PortfolioHolding) => h.symbol === symbol
    );
    if (!holding || holding.quantity < quantity) {
      throw new Error("No tienes suficientes activos para vender");
    }
  }
  public portfolioAction(user: User, symbol: string, quantity: number) {
    const portfolio =
      this.TradingContext.portfolioRepository.getPortfolioByUserId(user.id);
    portfolio?.removeHolding(symbol, quantity);
  }
}
