import { MechanicalAssistanceDto } from "../dtos/mechanicalAssistanceDto";
import { MechanicalAssistance } from "../models/mechanicalAssistance";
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