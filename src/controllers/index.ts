import { TradingService } from "../services/TradingService/TradingService";
import { MarketAnalysisService } from "../services/MarketAnalysisService";
import { MarketSimulationService } from "../services/MarketSimulationService";
import { DataTradingFacade } from "../services/TradingService/DataTradingFacade";

import {
  InMemoryAssetRepository,
  InMemoryMarketDataRepository,
  InMemoryOrderRepository,
  InMemoryPortfolioRepository,
  InMemoryTransactionRepository,
  InMemoryUserRepository,
} from "../utils/Repositories/Persistence/index";
import { RiskAnalysisStrategy } from "../services/MarketSimulationServer/analysis/RiskAnalysisStrategy";
import { DataSeeder } from "../utils/DataSeeder";

const assetRepository = new InMemoryAssetRepository();
const marketDataRepository = new InMemoryMarketDataRepository();
const orderRepository = new InMemoryOrderRepository();
const portfolioRepository = new InMemoryPortfolioRepository();
const transactionRepository = new InMemoryTransactionRepository();
const userRepository = new InMemoryUserRepository();

// inicializacion de los datos
const dataSeeder = new DataSeeder(
  userRepository,
  assetRepository,
  marketDataRepository,
  portfolioRepository
);

// se siembran o guardan los datos
dataSeeder.UserSeeder();
dataSeeder.AssetSeeder();
dataSeeder.MarketDataSeeder();
// se inicializa la fachada 
const dataFacade = new DataTradingFacade(
  userRepository,
  assetRepository,
  marketDataRepository,
  portfolioRepository,
  transactionRepository,
  orderRepository
);
import { AuthController } from "./AuthController";
import { UserController } from "./UserController";
import { MarketController } from "./MarketController";
import { TradingController } from "./TradingController";
import { PortfolioController } from "./PortfolioController";
import { AnalysisController } from "./AnalysisController";

// se inicializan los servicios
export const tradingService = new TradingService(dataFacade);
export const defaultAnalysistrategy = new RiskAnalysisStrategy(dataFacade);
export const analysisService = new MarketAnalysisService(
  defaultAnalysistrategy
);
export const marketSimulation = MarketSimulationService.getInstance(dataFacade);

// se exporta  la fachada para que la usen otros modulos
export { dataFacade, userRepository };

// se instancian los controladores
export const AuthControllerInstance = new AuthController();
export const UserControllerInstance = new UserController(dataFacade);
export const MarketControllerInstance = new MarketController(dataFacade);
export const TradingControllerInstance = new TradingController(tradingService);
export const PortfolioControllerInstance = new PortfolioController(dataFacade);
export const AnalysisControllerInstance = new AnalysisController(dataFacade);
