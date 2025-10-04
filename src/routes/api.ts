import { Router } from "express";
import { authenticateApiKey, validateTradeData } from "../middleware/auth";
import { AuthController as AuthControllerClass } from "../controllers/AuthController";
import {
  AuthControllerInstance as AuthController,
  UserControllerInstance as UserController,
  MarketControllerInstance as MarketController,
  TradingControllerInstance as TradingController,
  PortfolioControllerInstance as PortfolioController,
  AnalysisControllerInstance as AnalysisController,
} from "../controllers";

const router = Router();
// Rutas de autenticación
router.get(
  "/auth/validate",
  authenticateApiKey,
  AuthControllerClass.validateApiKey
);
router.get(
  "/users/profile",
  authenticateApiKey,
  UserController.getProfile.bind(UserController)
);
router.put(
  "/users/profile",
  authenticateApiKey,
  UserController.updateProfile.bind(UserController)
);

// Rutas de mercado (requieren autenticación)
router.get(
  "/market/prices",
  authenticateApiKey,
  MarketController.getPrices.bind(MarketController)
);
router.get(
  "/market/prices/:symbol",
  authenticateApiKey,
  MarketController.getPriceBySymbol.bind(MarketController)
);

// Rutas de trading (requieren autenticación y validación de datos)
router.post(
  "/trading/buy",
  authenticateApiKey,
  validateTradeData,
  TradingController.buyAsset.bind(TradingController)
);
router.post(
  "/trading/sell",
  authenticateApiKey,
  validateTradeData,
  TradingController.sellAsset.bind(TradingController)
);
router.get(
  "/trading/history",
  authenticateApiKey,
  TradingController.getTransactionHistory.bind(TradingController)
);

// Rutas de portafolio (requieren autenticación)
router.get(
  "/portfolio",
  authenticateApiKey,
  PortfolioController.getPortfolio.bind(PortfolioController)
);
router.get(
  "/portfolio/performance",
  authenticateApiKey,
  PortfolioController.getPerformance.bind(PortfolioController)
);

// Rutas de análisis (requieren autenticación)
router.get(
  "/analysis/risk",
  authenticateApiKey,
  AnalysisController.getRiskAnalysis.bind(AnalysisController)
);
router.get(
  "/analysis/recommendations",
  authenticateApiKey,
  AnalysisController.getRecommendations.bind(AnalysisController)
);

export default router;
