import { AssetSummary } from "../../models/controlTower/asset";
import ApiService from "../../services/api";
import { getAssetIdsByChassisList } from "../../utils/assetUtils";

let attentionScorescancelAbortController: AbortController | undefined;
export const fetchAttentionScores = async (assetIds: string[]): Promise<[number, string[]][]> => {
    if(attentionScorescancelAbortController) attentionScorescancelAbortController.abort();
    attentionScorescancelAbortController = new AbortController();

    const apiService = new ApiService();
    
    try {
        let totalScores: [number, string[]][] = [[0, []], [0, []]];

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunk = assetIds.slice(i, i + chunkSize);
            const date = new Date().toISOString();
            const [attentionResponse, criticalResponse] = await Promise.all([
                apiService.post<any>(`/big-numbers/vehicle/status`, { assetIds: chunk, filterType: 'ATTENTION_ERRORS', "page": 0, "pageSize": chunkSize, startAt: date, endAt: date }, { signal: attentionScorescancelAbortController.signal }),
                apiService.post<any>(`/big-numbers/vehicle/status`, { assetIds: chunk, filterType: 'CRITICAL_ERRORS', "page": 0, "pageSize": chunkSize, startAt: date, endAt: date }, { signal: attentionScorescancelAbortController.signal }),
            ]);
            if (attentionResponse.status === 200 && criticalResponse.status === 200) {
                totalScores[0][0] += attentionResponse.data.total ?? 0;
                totalScores[0][1] = [...totalScores[0][1], ...attentionResponse.data.data.map((el: any) => el.vehicleId)];
                
                totalScores[1][0] += criticalResponse.data.total ?? 0;
                totalScores[1][1] = [...totalScores[1][1], ...criticalResponse.data.data.map((el: any) => el.vehicleId)];
            }
        }

        attentionScorescancelAbortController = undefined;
        return totalScores;
    } catch (error: any) {
        if(error.code === "ERR_CANCELED") throw new Error("ERR_CANCELED");
        attentionScorescancelAbortController = undefined;
        console.error(error);
        return [[0, []], [0, []]];
    }
}

let pastDueMaintenanceAbortController: AbortController | undefined;
export const fetchPastDueMaintenance = async (assetIds: string[], assets: AssetSummary[]): Promise<[number, string[]]> => {
    if(pastDueMaintenanceAbortController) pastDueMaintenanceAbortController.abort();
    pastDueMaintenanceAbortController = new AbortController();

    const apiService = new ApiService();
    
    try {
        let total = 0;
        let pasDueMaintenanceAssetIds: string[] = [];

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunkAssetIds = assetIds.slice(i, i + chunkSize);
            const chunkChassisList = assets.filter(el => el && chunkAssetIds.includes(el.id)).map(el => el.chassis);
            const response = await apiService.post<any>(`/big-numbers/vehicle/past-due-maintenance`, { assetIds: chunkAssetIds.filter(el => el), chassisList: chunkChassisList.filter(el => el) }, { signal: pastDueMaintenanceAbortController.signal });
            if (response.status === 200) {
                total += response.data.total ?? 0;
                pasDueMaintenanceAssetIds = [...pasDueMaintenanceAssetIds, ...response.data.chassisList];
            }
        }
        
        pastDueMaintenanceAbortController = undefined;
        return [total, pasDueMaintenanceAssetIds];
    } catch (error: any) {
        if(error.code === "ERR_CANCELED") throw new Error("ERR_CANCELED");
        pastDueMaintenanceAbortController = undefined;
        console.error(error);
        return [0, []];
    }
}

let maintenanceInProgressAbortController: AbortController | undefined;
export const fetchInProgress = async (assetIds: string[], assets: AssetSummary[]): Promise<[number, string[]]> => {
    if(maintenanceInProgressAbortController) maintenanceInProgressAbortController.abort();
    maintenanceInProgressAbortController = new AbortController();

    if(!assetIds.length || !assets.length) return [0, []];
    const apiService = new ApiService();
    
    try {
        let total = 0;
        let inProgressAssetIds: string[] = [];

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunkAssetIds = assetIds.slice(i, i + chunkSize);
            const chunkChassisList = assets.filter(el => el && chunkAssetIds.includes(el.id)).map(el => el.chassis);
            const response = await apiService.post<any>(`/big-numbers/vehicle/in-progress`, { assetIds: chunkAssetIds.filter(el => el), chassisList: chunkChassisList.filter(el => el) }, { signal: maintenanceInProgressAbortController.signal });
            if (response.status === 200) {
                total += response.data.total ?? 0;
                inProgressAssetIds = [...inProgressAssetIds, ...getAssetIdsByChassisList(assets, response.data.chassisList)];
            }
        }

        maintenanceInProgressAbortController = undefined;
        return [total, inProgressAssetIds];
    } catch (error: any) {
        if(error.code === "ERR_CANCELED") throw new Error("ERR_CANCELED");
        maintenanceInProgressAbortController = undefined;
        console.error(error);
        return [0, []];
    }
}

let availableToScheduleAbortController: AbortController | undefined;
export const fetchAvailableToSchedule = async (assetIds: string[], assets: AssetSummary[]): Promise<[number, string[]]> => {
    if(availableToScheduleAbortController) availableToScheduleAbortController.abort();
    availableToScheduleAbortController = new AbortController();

    if(!assetIds.length || !assets.length) return [0, []];
    
    const apiService = new ApiService();
    
    try {
        let total = 0;
        let availableToScheduleAssetIds: string[] = [];

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunk = assetIds.slice(i, i + chunkSize);
            const response = await apiService.post<any>(
                `/big-numbers/available-to-schedule`, 
                { assets: assets.filter(el => el && chunk.includes(el.id)).map(el => ({ id: el.id, identification: el.chassis })).filter(el => el.id && el.identification) },
                { signal: availableToScheduleAbortController.signal }
            );
            if (response.status === 200) {
                total += response.data.total ?? 0;
                availableToScheduleAssetIds = [...availableToScheduleAssetIds, ...response.data.assetIds];
                // availableToScheduleAssetIds = [...availableToScheduleAssetIds, ...getAssetIdsByChassisList(assets, response.data.chassisList)];
            }
        }

        availableToScheduleAbortController = undefined;
        return [total, availableToScheduleAssetIds];
    } catch (error: any) {
        if(error.code === "ERR_CANCELED") throw new Error("ERR_CANCELED");
        availableToScheduleAbortController = undefined;
        console.error(error);
        return [0, []];
    }
}