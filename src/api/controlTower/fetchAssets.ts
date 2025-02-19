import { AssetSummaryDto } from "../../dtos/controlTower/assetDto";
import { AssetSummary } from "../../models/controlTower/asset";
import ApiService from "../../services/api";

export const fetchAssets = async (): Promise<AssetSummary[]> => {
    const apiService = new ApiService();
    
    try {
        const response = await apiService.get<any>(`/assets/group/all`);
        if (response.status === 200) {
            return response.data.map(AssetSummaryDto);
        } else return [];
    } catch (error) {
        console.error(error);
        return [];
    }
}