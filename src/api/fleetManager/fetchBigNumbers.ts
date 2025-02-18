import { AssetSummary } from "../../models/fleetManager/asset";
import ApiService from "../../services/api";
import { getAssetIdsByChassisList } from "../../utils/assetUtils";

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

export const fetchPastDueMaintenance = async (assetIds: string[], assets: AssetSummary[]): Promise<[number, string[]]> => {
    const apiService = new ApiService();
    
    try {
        let total = 0;
        let pastDueMaintenanceAssetIds: string[] = [];

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunkAssetIds = assetIds.slice(i, i + chunkSize);
            const chunkChassisList = assets.filter(el => el && chunkAssetIds.includes(el.id)).map(el => el.chassis);
            const response = await apiService.post<any>(`/big-numbers/vehicle/past-due-maintenance`, { assetIds: chunkAssetIds.filter(el => el), chassisList: chunkChassisList.filter(el => el) });
            if (response.status === 200) {
                total += response.data.total ?? 0;
                pastDueMaintenanceAssetIds = [...pastDueMaintenanceAssetIds, ...response.data.chassisList];
            }
        }

        return [total, pastDueMaintenanceAssetIds];
    } catch (error) {
        console.error(error);
        return [0, []];
    }
}

export const fetchInProgress = async (assetIds: string[], assets: AssetSummary[]): Promise<[number, string[]]> => {
    if(!assetIds.length || !assets.length) return [0, []];
    const apiService = new ApiService();
    
    try {
        let total = 0;
        let inProgressAssetIds: string[] = [];

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunkAssetIds = assetIds.slice(i, i + chunkSize);
            const chunkChassisList = assets.filter(el => el && chunkAssetIds.includes(el.id)).map(el => el.chassis);
            const response = await apiService.post<any>(`/big-numbers/vehicle/in-progress`, { assetIds: chunkAssetIds.filter(el => el), chassisList: chunkChassisList.filter(el => el) });
            if (response.status === 200) {
                total += response.data.total ?? 0;
                inProgressAssetIds = [...inProgressAssetIds, ...getAssetIdsByChassisList(assets, response.data.chassisList)];
            }
        }

        return [total, inProgressAssetIds];
    } catch (error) {
        console.error(error);
        return [0, []];
    }
}

export const fetchScheduled = async (assetIds: string[], assets: AssetSummary[]): Promise<[number, string[]]> => {
    const apiService = new ApiService();
    
    try {
        let total = 0;
        let scheduledAssetIds: string[] = [];

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunkAssetIds = assetIds.slice(i, i + chunkSize);
            const chunkChassisList = assets.filter(el => el && chunkAssetIds.includes(el.id)).map(el => el.chassis);
            const response = await apiService.post<any>(`/big-numbers/vehicle/scheduled`, { assetIds: chunkAssetIds.filter(el => el), chassisList: chunkChassisList.filter(el => el) });
            if (response.status === 200) {
                total += response.data.total ?? 0;
                scheduledAssetIds = [...scheduledAssetIds, ...getAssetIdsByChassisList(assets, response.data.chassisList)];
            }
        }

        return [total, scheduledAssetIds];
    } catch (error) {
        console.error(error);
        return [0, []];
    }
}

export const fetchAvailableToSchedule = async (assetIds: string[], assets: AssetSummary[]): Promise<[number, string[]]> => {
    if(!assetIds.length || !assets.length) return [0, []];

    const apiService = new ApiService();
    
    try {
        let total = 0;
        let toScheduleAssetIds: string[] = [];

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunk = assetIds.slice(i, i + chunkSize);
            const response = await apiService.post<any>(
                `/big-numbers/available-to-schedule`, 
                { assets: assets.filter(el => el && chunk.includes(el.id)).map(el => ({ id: el.id, identification: el.chassis })).filter(el => el.id && el.identification) }
            );
            if (response.status === 200) {
                total += response.data.total ?? 0;
                toScheduleAssetIds = [...toScheduleAssetIds, ...response.data.assetIds];
                // toScheduleAssetIds = [...toScheduleAssetIds, ...getAssetIdsByChassisList(assets, response.data.chassisList)];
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
                rioAssetIds = [...rioAssetIds, ...(response.data?.assetIds ?? [])];
            }
        }

        return [total, rioAssetIds];
    } catch (error) {
        console.error(error);
        return [0, []];
    }
}

export const fetchAssetsByRioPlans = async (assetIds: string[]): Promise<{ [key: string]: string[] }> => {
    const apiService = new ApiService();
    
    try {
        let assetIdsByPlans: { [key: string]: string[] } = {};

        const chunkSize = 5000;
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunk = assetIds.slice(i, i + chunkSize);
            const response = await apiService.post<any>(`/big-numbers/rio`, { assetIds: chunk });
            if (response.status === 200) {
                response.data.plans.forEach((plan: any) => {
                    assetIdsByPlans[plan.name] = Array.from(new Set([...(assetIdsByPlans[plan.name] ?? []), ...plan.assetIds]));
                });
            }
        }

        return assetIdsByPlans;
    } catch (error) {
        console.error(error);
        return {};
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
                volksTotalAssetIds = [...volksTotalAssetIds, ...(response.data?.assetIds ?? [])];
            }
        }

        return [total, volksTotalAssetIds];
    } catch (error) {
        console.error(error);
        return [0, []];
    }
}