import ApiService from "../services/api";
import { getAssetIdsByChassisListFromAssetSummary } from "../utils/assetUtils";
import { IAssetSummary } from "./fetchMaintenance";
import { Asset } from "../models/asset";

export const fetchMaintenanceStats = async (persona: 'MANAGER' | 'TOWER' | 'CONSULTANT' | 'PARTNERSHIP', allAssets: Asset[]): Promise<{
    availableToSchedule: string[];
    delayed: string[];
    scheduled: string[];
    inProgress: string[];
}> => {
    const apiService = new ApiService();
    
    try {
        const response = await apiService.get<any>(`/occurrence/${persona}/stats`);
        if(response.status !== 200) throw new Error("Error fetching maintenance stats");

        const delayed = response.data.chassisListOccurrencesDelayed ?? [];
        const scheduled = response.data.chassisListOccurrencesNotStarted ?? [];
        const inProgress = response.data.chassisListOccurrencesInProgress ?? [];

        return {
            availableToSchedule: allAssets.filter(el => !scheduled.includes(el.chassis) && !delayed.includes(el.chassis) && !inProgress.includes(el.chassis)).map(el => el.chassis),
            delayed,
            scheduled: scheduled.filter((el: string) => !delayed.includes(el)),
            inProgress,
        };
    } catch (error) {
        console.error(error);
        return {
            availableToSchedule: [],
            delayed: [],
            scheduled: [],
            inProgress: [],
        };
    }
}

export const fetchAssetsByRioPlans = async (assets: IAssetSummary[]): Promise<{ [key: string]: string[] }> => {
    const apiService = new ApiService();
    
    try {
        let assetIdsByPlans: { [key: string]: string[] } = {};

        const chunkSize = 25000;
        const promises = [];
        for (let i = 0; i < assets.length; i += chunkSize) {
            const chunkList = assets.slice(i, i + chunkSize);
            promises.push(apiService.post<any>(`/big-numbers/rio`, { assetIds: chunkList.map(el => el.id), chassisList: chunkList.map(el => el.identification) }));
        }
        
        const responses = await Promise.all(promises);
        responses.forEach((response: any) => {
            if (response.status === 200) {
                response.data.plans.forEach((plan: any) => {
                    assetIdsByPlans[plan.name] = Array.from(new Set([...(assetIdsByPlans[plan.name] ?? []), ...plan.assetIds]));
                });
            }
        });

        return assetIdsByPlans;
    } catch (error) {
        console.error(error);
        return {};
    }
}

export const fetchVolksTotalAssets = async (assets: IAssetSummary[]): Promise<[number, string[], string[]]> => {
    const apiService = new ApiService();
    
    try {
        let total = 0;
        let volksTotalAssetIds: string[] = [];
        let withouVolksTotalAssetIds: string[] = [];

        const chunkSize = 25000;
        const promises = [];
        for (let i = 0; i < assets.length; i += chunkSize) {
            const chunk = assets.slice(i, i + chunkSize);
            promises.push(apiService.post<any>(
                `/big-numbers/vehicle/volks-total`, 
                { assets: chunk.map(el => ({ id: el.id, identification: el.identification })).filter(el => el.id && el.identification) })
            );
        }
        
        const responses = await Promise.all(promises);
        responses.forEach((response: any) => {
            if (response.status === 200) {
                total += response.data.total ?? 0;
                volksTotalAssetIds = [...volksTotalAssetIds, ...getAssetIdsByChassisListFromAssetSummary(assets, response.data.chassisList)];
            }
        });
        
        withouVolksTotalAssetIds = assets.filter(el => !volksTotalAssetIds.includes(el.id)).map(el => el.id);

        return [total, volksTotalAssetIds, withouVolksTotalAssetIds];
    } catch (error) {
        console.error(error);
        return [0, [], []];
    }
}