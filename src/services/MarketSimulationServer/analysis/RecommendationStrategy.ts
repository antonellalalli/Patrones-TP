import { DataTradingFacade } from "../../TradingService/DataTradingFacade";
import { AnalysisStrategy } from "./AnalysisStrategy";
import { Portfolio } from "../../../models";

export class RecommendationStrategy implements AnalysisStrategy {
  constructor(private TradingFacade: DataTradingFacade) {}
  analyze(portfolio: Portfolio): any[] {
    if (!portfolio) throw new Error("Portafolio no encontrado");

    const user = this.TradingFacade.userRepository.getUserById(
      portfolio.userId
    );
    if (!user) throw new Error("Usuario no encontrado");

    const recs: any[] = [];
    const allAssets = this.TradingFacade.assetRepository.getAllAssets();

    allAssets.forEach((asset) => {
      const alreadyHas = portfolio.holdings.some(
        (h) => h.symbol === asset.symbol
      );
      if (!alreadyHas) {
        recs.push({
          symbol: asset.symbol,
          name: asset.name,
          suggestion: this.generateSuggestion(asset.sector, user.riskTolerance),
        });
      }
    });

    return recs.slice(0, 5);
  }

  private generateSuggestion(sector: string, risk: string): string {
    if (risk === "low") return `Activo de bajo riesgo recomendado en ${sector}`;
    if (risk === "high") return `Oportunidad agresiva en ${sector}`;
    return `Activo balanceado en ${sector}`;
  }
}
