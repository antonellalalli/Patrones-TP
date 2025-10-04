import { MarketData } from "../../../models/index";

// interfaz para los observadores del mercado
export interface MarketObserver {
  onMarketUpdate(updatedMarketData: MarketData): void;
}
