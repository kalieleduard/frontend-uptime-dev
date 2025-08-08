import ApiService from "../services/api";
import { getAssetIdsByChassisListFromAssetSummary } from "../utils/assetUtils";
import { IAssetSummary } from "./fetchMaintenance";
import { Asset } from "../models/asset";
import { useRioPlansCache, useVolksTotalCache } from "../hooks/useAssets";

export const fetchMaintenanceStats = async (persona: 'MANAGER' | 'TOWER' | 'CONSULTANT' | 'PARTNERSHIP', allAssets: Asset[]): Promise<{
    availableToSchedule: string[];
    scheduled: string[];
    inProgress: string[];
}> => {
    const apiService = new ApiService();
    
    try {
        const response = await apiService.get<any>(`/occurrence/${persona}/stats`);
        if(response.status !== 200) throw new Error("Error fetching maintenance stats");

        const scheduled = response.data.chassisListOccurrencesNotStarted ?? [];
        const inProgress = response.data.chassisListOccurrencesInProgress ?? [];

        return {
            availableToSchedule: allAssets.filter(el => !scheduled.includes(el.chassis) && !inProgress.includes(el.chassis)).map(el => el.chassis),
            scheduled: scheduled,
            inProgress,
        };
    } catch (error) {
        console.error(error);
        return {
            availableToSchedule: [],
            scheduled: [],
            inProgress: [],
        };
    }
}

export const fetchMaintenanceDelayed = async (assets: {id: string, identification: string}[]): Promise<string[]> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.post<any>(`/big-numbers/vehicle/past-due-maintenance`, { assets });
        return response.data.chassisList ?? [];
    } catch (error) {
        console.error(error);
        return [];
    }
}

export const fetchAssetsByRioPlans = async (assets: IAssetSummary[]): Promise<{ [key: string]: string[] }> => {
    const apiService = new ApiService();
    
    try {
        const assetsHash = JSON.stringify(assets.map(asset => ({ id: asset.id, identification: asset.identification })).sort((a, b) => a.id.localeCompare(b.id)));
        const cacheKey = `rio_plans_${btoa(assetsHash).slice(0, 50)}`;
        
        const cachedData = useRioPlansCache.getState().getCachedData(cacheKey);
        if (cachedData) {
            return cachedData;
        }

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

        useRioPlansCache.getState().setCachedData(cacheKey, assetIdsByPlans);

        return assetIdsByPlans;
    } catch (error) {
        console.error(error);
        return {};
    }
}

export const fetchVolksTotalAssets = async (assets: IAssetSummary[]): Promise<[number, string[], string[]]> => {
    const apiService = new ApiService();
    
    try {
        const assetsHash = JSON.stringify(assets.map(asset => ({ id: asset.id, identification: asset.identification })).sort((a, b) => a.id.localeCompare(b.id)));
        const cacheKey = `volks_total_${btoa(assetsHash).slice(0, 50)}`;
        
        const cachedData = useVolksTotalCache.getState().getCachedData(cacheKey);
        if (cachedData) {
            return cachedData;
        }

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

        const result: [number, string[], string[]] = [total, volksTotalAssetIds, withouVolksTotalAssetIds];

        useVolksTotalCache.getState().setCachedData(cacheKey, result);

        return result;
    } catch (error) {
        console.error(error);
        return [0, [], []];
    }
}