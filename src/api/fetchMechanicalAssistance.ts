import { MechanicalAssistanceDto } from "../dtos/mechanicalAssistanceDto";
import { ActivationHistoricLog, MechanicalAssistance } from "../models/mechanicalAssistance";
import ApiService from "../services/api";

export const fetchMechanicalAssistanceList = async (page?: number, sortDirection?: string, queryChassis?: string, date?: string): Promise<MechanicalAssistance[]> => {
    const apiService = new ApiService();
    
    try {
        const response = await apiService.post<any>(`/assistance/by-chassis-list?limit=20&page=${page || 1}&sortDirection=${sortDirection || "asc"}&queryChassis=${queryChassis || ""}&date=${date || ""}`, {});
        if (response.status === 200) {
            return response.data.map(MechanicalAssistanceDto);
        } else return [];
    } catch (error) {
        console.error(error);
        return [];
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