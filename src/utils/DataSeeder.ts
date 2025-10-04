import { MarketData, Portfolio, User } from "../models";
import { DataGenerator } from "./DataGenerator";
import { IAssetRepository } from "./Repositories/Contracts/IAssetRepository";
import { IMarketDataRepository } from "./Repositories/Contracts/IMarketDataRepository";
import { IPortfolioRepository } from "./Repositories/Contracts/IPortfolioRepository";
import { IUserRepository } from "./Repositories/Contracts/IUserRepository";

export class DataSeeder {
  dataGenerator = new DataGenerator();
  private userRepository: IUserRepository;
  private assetRepository: IAssetRepository;
  private marketRepository: IMarketDataRepository;
  private portfolioRepository: IPortfolioRepository;
  constructor(
    userRepository: IUserRepository,
    assetRepository: IAssetRepository,
    marketRepository: IMarketDataRepository,
    portfolioRepository: IPortfolioRepository
  ) {
    this.userRepository = userRepository;
    this.assetRepository = assetRepository;
    this.marketRepository = marketRepository;
    this.portfolioRepository = portfolioRepository;
  }
  public UserSeeder() {
    const defaultusers = this.dataGenerator.GenerateDefaultUsers();
    defaultusers.forEach((user: User) => {
      this.userRepository.saveUser(user);
      const newportfolio = new Portfolio(user.id);
      this.portfolioRepository.savePortfolio(newportfolio);
    });
  }

  public AssetSeeder() {
    const defaultassets = this.dataGenerator.GenerateDefaultAssets();
    defaultassets.forEach((asset) => {
      this.assetRepository.saveAsset(asset);
    });
  }

  public MarketDataSeeder() {
    const datamarket: MarketData[] =
      this.dataGenerator.GenerateDefaultDataMarket();
    datamarket.forEach((data) => {
      this.marketRepository.saveMarketData(data);
    });
  }
}
