import { Transaction, Order, Asset, User, Portfolio } from "../../models/index";
import { config } from "../../config/config";
import { OrderType } from "./enum";
import { TransactionDTO } from "./TransactionDTO";
import { DataTradingFacade } from "./DataTradingFacade";
export abstract class TemplateOrder {
  constructor(protected TradingContext: DataTradingFacade) {}
  OrderProcess(
    userId: string,
    symbol: string,
    quantity: number,
    type: OrderType
  ): Transaction {
    const asset = this.getAsset(symbol);
    const user = this.validateUser(userId);
    const { currentPrice: executionPrice, symbol: assetSymbol } = asset;
    const { fees, totalCost } = this.calculateValues(
      type,
      quantity,
      executionPrice
    );
    const dto: TransactionDTO = {
      user,
      symbol: assetSymbol,
      quantity,
      type,
      calculatedValues: { executionPrice, fees, totalCost },
    };
    this.validate(dto);

    return this.generateTransaction(dto);
  }

  private validateUser(userId: string): User {
    const user = this.TradingContext.userRepository.getUserById(userId);
    if (!user) {
      throw new Error("Usuario no encontrado");
    }
    return user;
  }
  private getAsset(symbol: string): Asset {
    const asset = this.TradingContext.assetRepository.getAssetBySymbol(symbol);
    if (!asset) {
      throw new Error("Activo no encontrado");
    }
    return asset;
  }
  protected abstract validate(dto: TransactionDTO): void;

  private calculateFees(grossamount: number, type: OrderType): number {
    const feeConfig = config.tradingFees;
    const feePercentage =
      type === OrderType.BUY
        ? feeConfig.buyFeePercentage
        : feeConfig.sellFeePercentage;
    return Math.max(grossamount * feePercentage, config.tradingFees.minimumFee);
  }
  private calculateValues(
    type: OrderType,
    quantity: number,
    executionPrice: number
  ) {
    const grossAmount = quantity * executionPrice;
    const fees = this.calculateFees(grossAmount, type);
    const totalCost = grossAmount + (type === OrderType.BUY ? fees : -fees);
    return { fees, totalCost };
  }
  private generateTransaction(dto: TransactionDTO): Transaction {
    const {
      user,
      type,
      symbol,
      quantity,
      calculatedValues: { executionPrice, fees, totalCost },
    } = dto;
    const transaction = new Transaction(
      this.generateTransactionId(),
      user.id,
      type,
      symbol,
      quantity,
      executionPrice,
      fees
    );

    this.updateUserBalance(user, totalCost, type);
    this.updatePortfolio(user, symbol, quantity, executionPrice);
    this.completeTransaction(transaction);
    this.simulateMarketImpact(symbol, quantity, type);

    return transaction;
  }
  private completeTransaction(transaction: Transaction): void {
    transaction.complete();
    this.TradingContext.transactionRepository.addTransaction(transaction);
  }

  private updateUserBalance(
    user: User,
    totalCost: number,
    type: OrderType
  ): void {
    type === OrderType.SELL
      ? user.addBalance(totalCost)
      : user.deductBalance(totalCost);
    this.TradingContext.userRepository.updateUser(user);
  }
  private updatePortfolio(
    user: User,
    symbol: string,
    quantity: number,
    price: number
  ): void {
    const portfolio =
      this.TradingContext.portfolioRepository.getPortfolioByUserId(user.id);
    if (!portfolio) return;

    this.portfolioAction(user, symbol, quantity, price);
    this.updateHolding(portfolio);
    portfolio.calculateTotals();
    portfolio.lastUpdated = new Date();
    this.TradingContext.portfolioRepository.updatePortfolio(portfolio);
  }

  private updateHolding(portfolio: Portfolio) {
    for (const holding of portfolio.holdings)
      holding.updateCurrentValue(
        this.TradingContext.assetRepository.getAssetBySymbol(holding.symbol)
          ?.currentPrice || 0
      );
  }
  public abstract portfolioAction(
    user: User,
    symbol: string,
    quantity: number,
    price?: number
  ): void;

  private simulateMarketImpact(
    symbol: string,
    quantity: number,
    action: OrderType
  ): void {
    const { impactDivisor, impactMultiplier } = config.MarketImpact;
    const marketData =
      this.TradingContext.marketRepository.getMarketDataBySymbol(symbol);
    if (!marketData) return;
    const asset = this.getAsset(symbol);
    const factor = action === OrderType.BUY ? 1 : -1;
    const priceImpact =
      marketData.price * (quantity / impactDivisor) * impactMultiplier;
    const newPrice = marketData.price + priceImpact * factor;
    const lastDate = new Date();
    marketData.change = newPrice - marketData.price;
    marketData.changePercent = (marketData.change / marketData.price) * 100;
    marketData.price = newPrice;
    marketData.timestamp = lastDate;
    asset.currentPrice = newPrice;
    asset.lastUpdated = lastDate;
    this.TradingContext.assetRepository.updateAsset(asset);
    this.TradingContext.marketRepository.updateMarketData(marketData);
  }
  private generateTransactionId(): string {
    return "txn_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9);
  }
  getTransactionHistory(userId: string): Transaction[] {
    return this.TradingContext.transactionRepository.getTransactionsByUserId(
      userId
    );
  }
}
