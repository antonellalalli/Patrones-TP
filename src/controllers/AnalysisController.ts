import { Request, Response } from "express";
import { MarketAnalysisService } from "../services/MarketAnalysisService";
import { RiskAnalysisStrategy } from "../services/MarketSimulationServer/analysis/RiskAnalysisStrategy";
import { RecommendationStrategy } from "../services/MarketSimulationServer/analysis/RecommendationStrategy";
import { TechnicalAnalysisStrategy } from "../services/MarketSimulationServer/analysis/TechnicalAnalysisStrategy";
import { DataTradingFacade } from "../services/TradingService/DataTradingFacade";

// controlador de análisis con Strategy
export class AnalysisController {
  constructor(private TradingFacade: DataTradingFacade) {}
  async getRiskAnalysis(req: Request, res: Response) {
    try {
      const user = req.user;
      const portfolio =
        this.TradingFacade.portfolioRepository.getPortfolioByUserId(user.id);

      if (!portfolio) {
        return res.status(404).json({
          error: "Portafolio no encontrado",
          message: "No se encontró un portafolio para este usuario",
        });
      }

      const service = new MarketAnalysisService(
        new RiskAnalysisStrategy(this.TradingFacade)
      );
      const riskAnalysis = service.executeAnalysis(portfolio);

      res.json({ riskAnalysis });
    } catch (error) {
      res.status(500).json({
        error: "Error en análisis de riesgo",
        message: error instanceof Error ? error.message : "Error desconocido",
      });
    }
  }

  async getRecommendations(req: Request, res: Response) {
    try {
      const user = req.user;
      const portfolio =
        this.TradingFacade.portfolioRepository.getPortfolioByUserId(user.id);

      if (!portfolio) {
        return res.status(404).json({
          error: "Portafolio no encontrado",
          message: "No se encontró un portafolio para este usuario",
        });
      }

      const service = new MarketAnalysisService(
        new RecommendationStrategy(this.TradingFacade)
      );
      const recommendations = service.executeAnalysis(portfolio);

      res.json({ recommendations });
    } catch (error) {
      res.status(500).json({
        error: "Error al generar recomendaciones",
        message: error instanceof Error ? error.message : "Error desconocido",
      });
    }
  }

  async getTechnicalAnalysis(req: Request, res: Response) {
    try {
      const { symbol } = req.params;
      const service = new MarketAnalysisService(
        new TechnicalAnalysisStrategy(this.TradingFacade)
      );
      const analysis = service.executeAnalysis(symbol);

      res.json({ analysis });
    } catch (error) {
      res.status(500).json({
        error: "Error en análisis técnico",
        message: error instanceof Error ? error.message : "Error desconocido",
      });
    }
  }
}
