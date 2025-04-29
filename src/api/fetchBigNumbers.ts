import ApiService from "../services/api";
import { getAssetIdsByChassisList, getAssetIdsByChassisListFromAssetSummary } from "../utils/assetUtils";
import { IAssetSummary } from "./fetchMaintenance";

let attentionScorescancelAbortController: AbortController | undefined;
export const fetchAttentionScores = async (assetIds: string[]): Promise<[number, string[]][]> => {
    if(attentionScorescancelAbortController) attentionScorescancelAbortController.abort();
    attentionScorescancelAbortController = new AbortController();

    const apiService = new ApiService();
    
    try {
        let totalScores: [number, string[]][] = [[0, []], [0, []]];

        const chunkSize = 25000;
        const attentionResponsePromisses = [];
        const criticalResponsePromisses = [];

        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunk = assetIds.slice(i, i + chunkSize);
            const date = new Date().toISOString();
            attentionResponsePromisses.push(apiService.post<any>(`/big-numbers/vehicle/status`, { assetIds: chunk, filterType: 'ATTENTION_ERRORS', "page": 0, "pageSize": chunkSize, startAt: date, endAt: date }, { signal: attentionScorescancelAbortController.signal }));
            criticalResponsePromisses.push(apiService.post<any>(`/big-numbers/vehicle/status`, { assetIds: chunk, filterType: 'CRITICAL_ERRORS', "page": 0, "pageSize": chunkSize, startAt: date, endAt: date }, { signal: attentionScorescancelAbortController.signal }));
        }
        
        const [attentionResponses, criticalResponses] = await Promise.all([
            Promise.all(attentionResponsePromisses),
            Promise.all(criticalResponsePromisses)
        ]);

        attentionResponses.forEach((attentionResponse: any) => {
            if (attentionResponse.status === 200) {
                totalScores[0][0] += attentionResponse.data.total ?? 0;
                totalScores[0][1] = [...totalScores[0][1], ...attentionResponse.data.data.map((el: any) => el.vehicleId)];
            }
        });

        criticalResponses.forEach((criticalResponse: any) => {
            if (criticalResponse.status === 200) {
                totalScores[1][0] += criticalResponse.data.total ?? 0;
                totalScores[1][1] = [...totalScores[1][1], ...criticalResponse.data.data.map((el: any) => el.vehicleId)];
            }
        });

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
export const fetchPastDueMaintenance = async (assetIds: string[], assets: IAssetSummary[]): Promise<[number, string[]]> => {
    if(pastDueMaintenanceAbortController) pastDueMaintenanceAbortController.abort();
    pastDueMaintenanceAbortController = new AbortController();

    const apiService = new ApiService();
    
    try {
        let total = 0;
        let pasDueMaintenanceAssetIds: string[] = [];

        const chunkSize = 25000;
        const promises = [];
        for (let i = 0; i < assetIds.length; i += chunkSize) {
            const chunk = assetIds.slice(i, i + chunkSize);
            promises.push(apiService.post<any>(
                `/big-numbers/vehicle/past-due-maintenance`, 
                { assets: assets.filter(el => el && chunk.includes(el.id)).map(el => ({ id: el.id, identification: el.identification })).filter(el => el.id && el.identification) },
                { signal: pastDueMaintenanceAbortController.signal }
            ));
        }

        const responses = await Promise.all(promises);
        responses.forEach((response: any) => {
            if (response.status === 200) {
                total += response.data.total ?? 0;
                pasDueMaintenanceAssetIds = [...pasDueMaintenanceAssetIds, ...getAssetIdsByChassisList(assets, response.data.chassisList)];
            }
        });
        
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
export const fetchInProgress = async (assets: IAssetSummary[]): Promise<[number, string[]]> => {
    if(maintenanceInProgressAbortController) maintenanceInProgressAbortController.abort();
    maintenanceInProgressAbortController = new AbortController();

    if(!assets.length) return [0, []];
    const apiService = new ApiService();
    
    try {
        let total = 0;
        let inProgressAssetIds: string[] = [];

        const chunkSize = 25000;
        const promises = [];
        for (let i = 0; i < assets.length; i += chunkSize) {
            const chunkList = assets.slice(i, i + chunkSize);
            promises.push(apiService.post<any>(`/big-numbers/vehicle/in-progress`, { assetIds: chunkList.map(el => el.id), chassisList: chunkList.map(el => el.identification) }, { signal: maintenanceInProgressAbortController.signal }));
        }

        const responses = await Promise.all(promises);
        responses.forEach((response: any) => {
            if (response.status === 200) {
                total += response.data.total ?? 0;
                inProgressAssetIds = [...inProgressAssetIds, ...getAssetIdsByChassisListFromAssetSummary(assets, response.data.chassisList)];
            }
        });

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
export const fetchAvailableToSchedule = async (assets: IAssetSummary[]): Promise<[number, string[]]> => {
    if(availableToScheduleAbortController) availableToScheduleAbortController.abort();
    availableToScheduleAbortController = new AbortController();

    if(!assets.length) return [0, []];
    
    const apiService = new ApiService();
    
    try {
        let total = 0;
        let availableToScheduleAssetIds: string[] = [];

        const chunkSize = 25000;
        const promises = [];
        for (let i = 0; i < assets.length; i += chunkSize) {
            const chunk = assets.slice(i, i + chunkSize);
            promises.push(apiService.post<any>(
                `/big-numbers/available-to-schedule`, 
                { assets: chunk },
                { signal: availableToScheduleAbortController.signal }
            ));
        }
        
        const responses = await Promise.all(promises);
        responses.forEach((response: any) => {
            if (response.status === 200) {
                total += response.data.total ?? 0;
                availableToScheduleAssetIds = [...availableToScheduleAssetIds, ...getAssetIdsByChassisListFromAssetSummary(assets, response.data.chassisList)];
            }
        });

        availableToScheduleAbortController = undefined;
        return [total, availableToScheduleAssetIds];
    } catch (error: any) {
        if(error.code === "ERR_CANCELED") throw new Error("ERR_CANCELED");
        availableToScheduleAbortController = undefined;
        console.error(error);
        return [0, []];
    }
}

export const fetchDelayedMaintenance = async (assets: IAssetSummary[]): Promise<[number, string[]]> => {
    const apiService = new ApiService();
    
    try {
        let total = 0;
        let delayedMaintenanceAssetIds: string[] = [];

        const chunkSize = 25000;
        const promises = [];
        for (let i = 0; i < assets.length; i += chunkSize) {
            const chunkList = assets.slice(i, i + chunkSize);
            promises.push(apiService.post<any>(`/big-numbers/vehicle/delayed-maintenance`, { chassisList: chunkList.map(el => el.identification) }));
        }
        const responses = await Promise.all(promises);
        responses.forEach((response: any) => {
            if (response.status === 200) {
                total += response.data.total ?? 0;
                delayedMaintenanceAssetIds = [...delayedMaintenanceAssetIds, ...getAssetIdsByChassisListFromAssetSummary(assets, response.data.chassisList)];
            }
        });

        return [total, delayedMaintenanceAssetIds];
    } catch (error) {
        console.error(error);
        return [0, []];
    }
}

export const fetchScheduled = async (assets: IAssetSummary[]): Promise<[number, string[]]> => {
    const apiService = new ApiService();
    
    try {
        let total = 0;
        let scheduledAssetIds: string[] = [];

        const chunkSize = 25000;
        const promises = [];
        for (let i = 0; i < assets.length; i += chunkSize) {
            const chunkList = assets.slice(i, i + chunkSize);
            promises.push(apiService.post<any>(`/big-numbers/vehicle/scheduled`, { assetIds: chunkList.map(el => el.id), chassisList: chunkList.map(el => el.identification) }));
        }
        
        const responses = await Promise.all(promises);
        responses.forEach((response: any) => {
            if (response.status === 200) {
                total += response.data.total ?? 0;
                scheduledAssetIds = [...scheduledAssetIds, ...getAssetIdsByChassisListFromAssetSummary(assets, response.data.chassisList)];
            }
        });

        return [total, scheduledAssetIds];
    } catch (error) {
        console.error(error);
        return [0, []];
    }
}

export const fetchRioAssets = async (assets: IAssetSummary[]): Promise<[number, string[]]> => {
    const apiService = new ApiService();
    
    try {
        let total = 0;
        let rioAssetIds: string[] = [];

        const chunkSize = 25000;
        const promises = [];
        for (let i = 0; i < assets.length; i += chunkSize) {
            const chunkList = assets.slice(i, i + chunkSize);
            promises.push(apiService.post<any>(`/big-numbers/vehicle/rio`, { assetIds: chunkList.map(el => el.id), chassisList: chunkList.map(el => el.identification) }));
        }
        
        const responses = await Promise.all(promises);
        responses.forEach((response: any) => {
            if (response.status === 200) {
                total += response.data.total ?? 0;
                rioAssetIds = [...rioAssetIds, ...getAssetIdsByChassisListFromAssetSummary(assets, response.data?.chassisList ?? [])];
            }
        });

        return [total, rioAssetIds];
    } catch (error) {
        console.error(error);
        return [0, []];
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