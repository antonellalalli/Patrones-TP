import { User } from "../../models";
import { TemplateOrder } from "./TemplateOrder";
import { TransactionDTO } from "./TransactionDTO";

export class BuyOrder extends TemplateOrder {
  protected validate(dto: TransactionDTO): void {
    const {
      user,
      quantity,
      calculatedValues: { totalCost },
    } = dto;
    if (!user.canAfford(totalCost)) {
      throw new Error("Fondos insuficientes");
    }
  }

  public portfolioAction(
    user: User,
    symbol: string,
    quantity: number,
    price?: number
  ) {
    const portfolio =
      this.TradingContext.portfolioRepository.getPortfolioByUserId(user.id);
    if (portfolio) {
      portfolio.addHolding(symbol, quantity, price || 0);
    }
  }
}
