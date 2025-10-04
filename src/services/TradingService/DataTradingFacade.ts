import {
  IAssetRepository,
  IMarketDataRepository,
  IOrderRepository,
  IPortfolioRepository,
  ITransactionRepository,
  IUserRepository,
} from "../../utils/Repositories/Contracts/index";

export class DataTradingFacade {
  constructor(
    public userRepository: IUserRepository,
    public assetRepository: IAssetRepository,
    public marketRepository: IMarketDataRepository,
    public portfolioRepository: IPortfolioRepository,
    public transactionRepository: ITransactionRepository,
    public orderRepository: IOrderRepository
  ) {}
}
