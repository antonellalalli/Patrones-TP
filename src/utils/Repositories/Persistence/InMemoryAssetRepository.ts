import { Asset } from "../../../models";
import { IAssetRepository } from "../Contracts/IAssetRepository";

export class InMemoryAssetRepository implements IAssetRepository {
  private assets: Map<string, Asset> = new Map();
  getAllAssets(): Asset[] {
    return Array.from(this.assets.values());
  }

  getAssetBySymbol(symbol: string): Asset | undefined {
    return this.assets.get(symbol);
  }
  saveAsset(asset: Asset): void {
    this.assets.set(asset.symbol, asset);
  }
  updateAsset(asset: Asset): void {
    this.assets.set(asset.symbol, asset);
  }
}
