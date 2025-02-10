import { AssetSummary } from "../../models/fleetManager/asset";
import ApiService from "../../services/api";

export const fetchAttentionScores = async (assetIds: string[]): Promise<number[]> => {
    const apiService = new ApiService();
    
    try {
        let totalScores = [0, 0];

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunk = assetIds.slice(i, i + chunkSize);
            const response = await apiService.post<any>(`/big-numbers/vehicle/notice`, { assetIds: chunk });
            if (response.status === 200) {
                totalScores[0] += response.data.scores?.find((score: any) => score.id === 'CRITICAL_ERRORS')?.score ?? 0;
                totalScores[1] += response.data.scores?.find((score: any) => score.id === 'ATTENTION_ERRORS')?.score ?? 0;
            }
        }

        return totalScores;
    } catch (error) {
        console.error(error);
        return [0, 0];
    }
}

export const fetchPastDueMaintenance = async (assetIds: string[]): Promise<[number, string[]]> => {
    const apiService = new ApiService();
    
    try {
        let total = 0;
        let pastDueMaintenanceAssetIds: string[] = [];

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunk = assetIds.slice(i, i + chunkSize);
            const response = await apiService.post<any>(`/big-numbers/vehicle/past-due-maintenance`, { assetIds: chunk });
            if (response.status === 200) {
                total += response.data.total ?? 0;
                pastDueMaintenanceAssetIds = [...pastDueMaintenanceAssetIds, ...response.data.assetIds];
            }
        }

        return [total, pastDueMaintenanceAssetIds];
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
        let toScheduleAssetIds: string[] = [];

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunk = assetIds.slice(i, i + chunkSize);
            const response = await apiService.post<any>(
                `/big-numbers/available-to-schedule`, 
                { assets: assets.filter(el => el && chunk.includes(el.id)).map(el => ({ id: el.id, identification: el.chassis })) }
            );
            if (response.status === 200) {
                total += response.data.total ?? 0;
                toScheduleAssetIds = [...toScheduleAssetIds, ...response.data.assetIds];
            }
        }

        return [total, toScheduleAssetIds];
    } catch (error) {
        console.error(error);
        return [0, []];
    }
}

export const fetchRioAssets = async (assetIds: string[]): Promise<[number, string[]]> => {
    const apiService = new ApiService();
    
    try {
        let total = 0;
        let rioAssetIds: string[] = [];

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunk = assetIds.slice(i, i + chunkSize);
            const response = await apiService.post<any>(`/big-numbers/vehicle/rio`, { assetIds: chunk });
            if (response.status === 200) {
                total += response.data.total ?? 0;
                rioAssetIds = [...rioAssetIds, ...response.data.assetIds];
            }
        }

        return [total, rioAssetIds];
    } catch (error) {
        console.error(error);
        return [0, []];
    }
}

export const fetchVolksTotalAssets = async (assetIds: string[]): Promise<[number, string[]]> => {
    const apiService = new ApiService();
    
    try {
        let total = 0;
        let volksTotalAssetIds: string[] = [];

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunk = assetIds.slice(i, i + chunkSize);
            const response = await apiService.post<any>(`/big-numbers/vehicle/volks-total`, { assetIds: chunk });
            if (response.status === 200) {
                total += response.data.total ?? 0;
                volksTotalAssetIds = [...volksTotalAssetIds, ...response.data.assetIds];
            }
        }

        return [total, volksTotalAssetIds];
    } catch (error) {
        console.error(error);
        return [0, []];
    }
}