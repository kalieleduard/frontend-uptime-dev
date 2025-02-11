import { AssetSummary } from "../../models/controlTower/asset";
import ApiService from "../../services/api";

export const fetchAttentionScores = async (assetIds: string[]): Promise<[number, string[]][]> => {
    const apiService = new ApiService();
    
    try {
        let totalScores: [number, string[]][] = [[0, []], [0, []]];

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunk = assetIds.slice(i, i + chunkSize);
            const date = new Date().toISOString();
            const [attentionResponse, criticalResponse] = await Promise.all([
                apiService.post<any>(`/big-numbers/vehicle/status`, { assetIds: chunk, filterType: 'ATTENTION_ERRORS', "page": 0, "pageSize": chunkSize, startAt: date, endAt: date }),
                apiService.post<any>(`/big-numbers/vehicle/status`, { assetIds: chunk, filterType: 'CRITICAL_ERRORS', "page": 0, "pageSize": chunkSize, startAt: date, endAt: date }),
            ]);
            if (attentionResponse.status === 200 && criticalResponse.status === 200) {
                totalScores[0][0] += attentionResponse.data.total ?? 0;
                totalScores[0][1] = [...totalScores[0][1], ...attentionResponse.data.data.map((el: any) => el.vehicleId)];
                
                totalScores[1][0] += criticalResponse.data.total ?? 0;
                totalScores[1][1] = [...totalScores[1][1], ...criticalResponse.data.data.map((el: any) => el.vehicleId)];
            }
        }

        return totalScores;
    } catch (error) {
        console.error(error);
        return [[0, []], [0, []]];
    }
}

export const fetchPastDueMaintenance = async (assetIds: string[]): Promise<[number, string[]]> => {
    const apiService = new ApiService();
    
    try {
        let total = 0;
        let pasDueMaintenanceAssetIds: string[] = [];

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunk = assetIds.slice(i, i + chunkSize);
            const response = await apiService.post<any>(`/big-numbers/vehicle/past-due-maintenance`, { assetIds: chunk });
            if (response.status === 200) {
                total += response.data.total ?? 0;
                pasDueMaintenanceAssetIds = [...pasDueMaintenanceAssetIds, ...response.data.assetIds];
            }
        }

        return [total, pasDueMaintenanceAssetIds];
    } catch (error) {
        console.error(error);
        return [0, []];
    }
}

export const fetchInProgress = async (assetIds: string[]): Promise<[number, string[]]> => {
    const apiService = new ApiService();
    
    try {
        let total = 0;
        let inProgressAssetIds: string[] = [];

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunk = assetIds.slice(i, i + chunkSize);
            const response = await apiService.post<any>(`/big-numbers/vehicle/in-progress`, { assetIds: chunk });
            if (response.status === 200) {
                total += response.data.total ?? 0;
                inProgressAssetIds = [...inProgressAssetIds, ...response.data.assetIds];
            }
        }

        return [total, inProgressAssetIds];
    } catch (error) {
        console.error(error);
        return [0, []];
    }
}

export const fetchAvailableToSchedule = async (assetIds: string[], assets: AssetSummary[]): Promise<[number, string[]]> => {
    const apiService = new ApiService();
    
    try {
        let total = 0;
        let availableToScheduleAssetIds: string[] = [];

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunk = assetIds.slice(i, i + chunkSize);
            const response = await apiService.post<any>(
                `/big-numbers/available-to-schedule`, 
                { assets: assets.filter(el => el && chunk.includes(el.id)).map(el => ({ id: el.id, identification: el.chassis })) }
            );
            if (response.status === 200) {
                total += response.data.total ?? 0;
                availableToScheduleAssetIds = [...availableToScheduleAssetIds, ...response.data.assetIds];
            }
        }

        return [total, availableToScheduleAssetIds];
    } catch (error) {
        console.error(error);
        return [0, []];
    }
}