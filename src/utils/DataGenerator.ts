import { MeasureMemoryMode } from "vm";
import { config } from "../config/config";
import { Asset, MarketData, User } from "../models";

export class DataGenerator {
  public GenerateDefaultUsers(): User[] {
    const defaultUsers: User[] = [
      new User(
        "demo_user",
        "demo_user",
        "demo@example.com",
        "demo-key-123",
        10000.0,
        "medium"
      ),
      new User(
        "admin_user",
        "admin_user",
        "admin@example.com",
        "admin-key-456",
        50000.0,
        "high"
      ),
      new User(
        "trader_user",
        "trader_user",
        "trader@example.com",
        "trader-key-789",
        25000.0,
        "low"
      ),
    ];
    return defaultUsers;
  }

  public GenerateDefaultAssets(): Asset[] {
    const DefaultAssets: Asset[] = config.market.baseAssets.map((baseasset) => {
      return new Asset(
        baseasset.symbol,
        baseasset.name,
        baseasset.basePrice,
        baseasset.sector
      );
    });
    return DefaultAssets;
  }

  public GenerateDefaultDataMarket(): MarketData[] {
    const DefaultDataMarket: MarketData[] = config.market.baseAssets.map(
      (baseasset) => {
        return new MarketData(baseasset.symbol, baseasset.basePrice);
      }
    );
    return DefaultDataMarket;
  }
}
