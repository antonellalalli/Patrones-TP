import { AnalysisStrategy } from "./MarketSimulationServer/analysis/AnalysisStrategy";

export class MarketAnalysisService {
  private strategy: AnalysisStrategy;

  constructor(strategy: AnalysisStrategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy: AnalysisStrategy): void {
    this.strategy = strategy;
  }

  executeAnalysis(data: any): any {
    if (!this.strategy) throw new Error("No se ha configurado estrategia");
    return this.strategy.analyze(data);
  }
}
