import { MarketData } from "../../../models/index";

// interfaz de simulacion de precios
export interface PriceSimulationStrategy {
  simulatePrice(currentPrice: number, marketData: MarketData): number;
}
