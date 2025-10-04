import { MarketData } from "../models/index";
import { config } from "../config/config";
import { PriceSimulationStrategy } from "./MarketSimulationServer/strategies/PriceSimulationStrategy";
import { DefaultPriceSimulationStrategy } from "./MarketSimulationServer/strategies/DefaultPriceSimulationStrategy";
import { MarketObserver } from "./MarketSimulationServer/observer/MarketObserver";
import { PortfolioService } from "../services/MarketSimulationServer/portfolio/PortfolioService";
import { DataTradingFacade } from "./TradingService/DataTradingFacade";

export class MarketSimulationService {
  private static instance: MarketSimulationService; // Singleton
  private dataFacade: DataTradingFacade;

  private isRunning = false;
  private intervalId: NodeJS.Timeout | null = null;
  private priceSimulationStrategy: PriceSimulationStrategy;
  private observers: MarketObserver[] = [];
  private portfolioService: PortfolioService;

  // Singleton
  constructor(
    dataFacade: DataTradingFacade,
    strategy?: PriceSimulationStrategy
  ) {
    this.dataFacade = dataFacade;
    this.priceSimulationStrategy =
      strategy || new DefaultPriceSimulationStrategy();
    this.portfolioService = new PortfolioService(dataFacade);
  }

  public static getInstance(
    dataFacade: DataTradingFacade,
    strategy?: PriceSimulationStrategy
  ): MarketSimulationService {
    if (!MarketSimulationService.instance) {
      MarketSimulationService.instance = new MarketSimulationService(
        dataFacade,
        strategy
      );
    }
    return MarketSimulationService.instance;
  }

  // Observers
  addObserver(observer: MarketObserver): void {
    this.observers.push(observer);
  }

  removeObserver(observer: MarketObserver): void {
    this.observers = this.observers.filter((obs) => obs !== observer);
  }

  private notifyObservers(updatedMarketData: MarketData): void {
    this.observers.forEach((observer) =>
      observer.onMarketUpdate(updatedMarketData)
    );
  }

  // Strategy
  setPriceSimulationStrategy(strategy: PriceSimulationStrategy): void {
    if (this.isRunning) {
      console.warn(
        "No se recomienda cambiar estrategia con la simulación en curso"
      );
    }
    this.priceSimulationStrategy = strategy;
  }

  // Control de simulación
  startMarketSimulation(): void {
    if (this.isRunning) return;

    this.isRunning = true;
    this.intervalId = setInterval(() => {
      this.updateMarketPrices();
    }, config.market.updateIntervalMs);
  }

  stopMarketSimulation(): void {
    if (!this.isRunning) return;

    this.isRunning = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  // Actualizar precios del mercado
  private updateMarketPrices(): void {
    const allMarketData = this.dataFacade.marketRepository.getAllMarketData();

    allMarketData.forEach((marketData) => {
      const newPrice = this.priceSimulationStrategy.simulatePrice(
        marketData.price,
        marketData
      );
      const change = newPrice - marketData.price;
      const changePercent = (change / marketData.price) * 100;

      marketData.price = newPrice;
      marketData.change = change;
      marketData.changePercent = changePercent;
      marketData.volume += Math.floor(
        Math.random() * config.market.maxRandomVolume
      );
      marketData.timestamp = new Date();

      this.dataFacade.marketRepository.updateMarketData(marketData);

      // Actualizar asset vinculado
      const asset = this.dataFacade.assetRepository.getAssetBySymbol(
        marketData.symbol
      );
      if (asset) {
        asset.currentPrice = newPrice;
        asset.lastUpdated = new Date();
        this.dataFacade.assetRepository.updateAsset(asset);
      }

      this.notifyObservers(marketData);
    });

    this.portfolioService.updateAllPortfolios();
  }

  // Estado de la simulación
  getSimulationStatus(): { isRunning: boolean; lastUpdate: Date | null } {
    return {
      isRunning: this.isRunning,
      lastUpdate: this.isRunning ? new Date() : null,
    };
  }
}
