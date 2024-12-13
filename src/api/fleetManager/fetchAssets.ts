import { AssetDto } from "../../dtos/fleetManager/assetDto";
import { Asset } from "../../models/fleetManager/asset";
import ApiService from "../../services/api";

export const fetchAssets = async (
    ids?: string[], 
    groupIds?: string[]
): Promise<Asset[]> => {
    const apiService = new ApiService();
    
    try {
        const query: string[] = [
            `${ids ? `assetIds=${ids.join(',')}` : ''}`,
            `${groupIds ? `groupIds=${groupIds.join(',')}` : ''}`
        ].filter((e: string) => e !== '');
        
        const response = await apiService.get<any>(`/maintenance?${query.join('&')}`);
        if (response.status === 200) {
            return response.data.list.map(AssetDto);
        } else return [];
    } catch (error) {
        console.error(error);
        return [];
    }
}