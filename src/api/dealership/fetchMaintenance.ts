import { assetDto, BigTableAssetDto } from "../../dtos/dealership/assetDto";
import { BigNumberDto } from "../../dtos/dealership/bigNumberDto";
import { Asset } from "../../models/dealership/asset";
import { BigNumber } from "../../models/dealership/bigNumbers";
import ApiService from "../../services/api";

export const fetchMaintenance = async ({
    ids,
    groupIds,
    limit,
    lastAssetId,
    chassis,
} : {
    ids?: string[], 
    groupIds?: string[],
    limit?: number,
    lastAssetId?: string,
    chassis?: string,
}): Promise<[Asset[], BigNumber?]> => {
    const apiService = new ApiService();
    
    try {
        const query: string[] = [
            ids?.length ? `assetIds=${ids.join(',')}` : '',
            groupIds?.length ? `groupIds=${groupIds.join(',')}` : '',
            limit ? `limit=${limit}` : '',
            lastAssetId ? `after=${lastAssetId}` : '',
            chassis ? `chassis=${chassis}` : '',
        ].filter(Boolean);
        
        const response = await apiService.get<any>(`/maintenance?${query.join('&')}`);
        if (response.status === 200) {
            const assets = response.data.list.map(BigTableAssetDto);
            return [
                assets,
                BigNumberDto(response.data.bigNumbers, assets)
            ];
        } else return [[], ];
    } catch (error) {
        console.error(error);
        return [[], ];
    }
}