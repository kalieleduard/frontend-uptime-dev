import { AssetDto } from "../dtos/assetDto";
import { Asset } from "../models/asset";
import { BigNumber } from "../models/bigNumbers";
import ApiService from "../services/api";

export interface IAssetSummary {
  id: string;
  identification: string;
  name: string;
}
export const fetchMaintenance = async (assetsSummary: IAssetSummary[]): Promise<[Asset[], BigNumber?]> => {
  const apiService = new ApiService();

  try {
    const response = await apiService.post<any>(`/maintenance`, {assets: assetsSummary});
    if (response.status === 200) {
      const assets = response.data.list.map((el: any) => {
        const asset = assetsSummary.find((asset: IAssetSummary) => asset.id === el.vehicle.assetId);
        return AssetDto({...el, vehicle: { ...el.vehicle, chassis: asset?.identification, name: asset?.name }});
      });
      return [
        assets,
        //BigNumberDto(response.data.bigNumbers, assets)
      ];
    } else return [[]];
  } catch (error) {
    console.error(error);
    return [[]];
  }
};
