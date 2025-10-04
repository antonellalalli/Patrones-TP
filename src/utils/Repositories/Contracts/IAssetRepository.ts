import { Asset } from "../../../models";

export interface IAssetRepository {
  getAllAssets(): Asset[];

  getAssetBySymbol(symbol: string): Asset | undefined;
  saveAsset(asset: Asset): void;
  updateAsset(asset: Asset): void;
}
