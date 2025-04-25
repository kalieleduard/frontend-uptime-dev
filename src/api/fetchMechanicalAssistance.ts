import { MechanicalAssistanceDto } from "../dtos/mechanicalAssistanceDto";
import { ActivationHistoricLog, MechanicalAssistance } from "../models/mechanicalAssistance";
import ApiService from "../services/api";

export const fetchMechanicalAssistanceList = async (lastKey?: string | null, sortDirection?: string, queryChassis?: string, date?: string, finished?: boolean): Promise<{lastKey?: string | null, items: MechanicalAssistance[]}> => {
    const apiService = new ApiService();
    
    try {
        const response = await apiService.get<any>(`/assistance?limit=20&lastKey=${lastKey || ''}&sortDirection=${sortDirection || "asc"}&queryChassis=${queryChassis || ""}&date=${date || ""}&state=${finished ? 'FN': 'PD'}`);
        if (response.status === 200) {
            return {items: response.data.items.map(MechanicalAssistanceDto), lastKey: response.data.lastKey};
        } else return {lastKey: null, items: []};
    } catch (error) {
        console.error(error);
        return {lastKey: null, items: []};
    }
}

export const fetchMechanicalAssistance = async (mechanicalAssistanceId: string): Promise<MechanicalAssistance | undefined> => {
    const apiService = new ApiService();
    
    try {
        const response = await apiService.get<any>(`/assistance/${mechanicalAssistanceId}`);
        if (response.status === 200) {
            return MechanicalAssistanceDto(response.data);
        } else return undefined;
    } catch (error) {
        console.error(error);
        return undefined;
    }
}

export const fetchMechanicalAssistanceHistory = async (mechanicalAssistanceId: string): Promise<ActivationHistoricLog[]> => {
    const apiService = new ApiService();
    
    try {
        const response = await apiService.get<any>(`/assistance/${mechanicalAssistanceId}/history`);
        if (response.status === 200) {
            return response.data.map((el: any) => ({
                log: el.stateDescription,
                expectedDate: new Date(new Date(el.date).getTime() - 3 * 60 * 60 * 1000),
                expectedStart: new Date(new Date(el.date).getTime() - 3 * 60 * 60 * 1000),
                expectedEnd: new Date(new Date(el.date).getTime() - 3 * 60 * 60 * 1000),
                date: new Date(new Date(el.date).getTime() - 3 * 60 * 60 * 1000),
                responsible: el.userHistory.isTower ? 'Torre de controle' : el.userHistory.dealershipName,
                done: false
            }));
        } else return [];
    } catch (error) {
        console.error(error);
        return [];
    }
}