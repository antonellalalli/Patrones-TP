import { AnalysisStrategy } from "./AnalysisStrategy";
import { Portfolio, RiskAnalysis } from "../../../models/index";
import { DataTradingFacade } from "../../TradingService/DataTradingFacade";

export class RiskAnalysisStrategy implements AnalysisStrategy {
  constructor(private TradingFacade: DataTradingFacade) {}
  analyze(portfolio: Portfolio): RiskAnalysis {
    if (!portfolio) throw new Error("Portafolio no encontrado");

    const diversificationScore = this.calculateDiversificationScore(portfolio);
    const volatilityScore = this.calculateVolatilityScore(portfolio);

    let risk: "low" | "medium" | "high" = "medium";
    if (volatilityScore < 30 && diversificationScore > 70) risk = "low";
    else if (volatilityScore < 60 && diversificationScore > 40) risk = "medium";
    else risk = "high";

    const recs = this.generateRecommendations(
      diversificationScore,
      volatilityScore,
      risk
    );

    const analysis = new RiskAnalysis(portfolio.userId);
    analysis.updateRisk(risk, diversificationScore, recs);
    return analysis;
  }

  private calculateDiversificationScore(portfolio: Portfolio): number {
    if (portfolio.holdings.length === 0) return 0;

    const sectors = new Set<string>();
    portfolio.holdings.forEach((h) => {
      const asset = this.TradingFacade.assetRepository.getAssetBySymbol(
        h.symbol
      );
      if (asset) sectors.add(asset.sector);
    });

    const sectorScore = Math.min(sectors.size / 5, 1) * 50;

    const totalValue = portfolio.totalValue;
    let concentrationPenalty = 0;
    portfolio.holdings.forEach((h) => {
      const weight = h.currentValue / totalValue;
      if (weight > 0.3) concentrationPenalty += (weight - 0.3) * 100;
    });

    const distributionScore = Math.max(50 - concentrationPenalty, 0);
    return Math.min(sectorScore + distributionScore, 100);
  }

  private calculateVolatilityScore(portfolio: Portfolio): number {
    if (portfolio.holdings.length === 0) return 0;

    let weightedVolatility = 0;
    const totalValue = portfolio.totalValue;

    portfolio.holdings.forEach((h) => {
      const weight = h.currentValue / totalValue;
      weightedVolatility += weight * this.getAssetVolatility(h.symbol);
    });

    return Math.min(weightedVolatility, 100);
  }

  private getAssetVolatility(symbol: string): number {
    const asset = this.TradingFacade.assetRepository.getAssetBySymbol(symbol);
    const map: Record<string, number> = {
      Technology: 65,
      Healthcare: 45,
      Financial: 55,
      Automotive: 70,
      "E-commerce": 60,
    };
    return asset ? map[asset.sector] ?? 50 : 50;
  }

  private generateRecommendations(
    divScore: number,
    volScore: number,
    risk: string
  ): string[] {
    const recs: string[] = [];
    if (divScore < 40) recs.push("Diversifica tu portafolio en más sectores");
    if (volScore > 70)
      recs.push("Reduce activos volátiles, añade más estables");
    if (risk === "high")
      recs.push("Alto riesgo detectado, revisa tu estrategia");
    if (divScore > 80 && volScore < 30)
      recs.push("Excelente balance, sigue así");
    if (recs.length === 0)
      recs.push("Portafolio balanceado, monitorea regularmente");
    return recs;
  }
}
