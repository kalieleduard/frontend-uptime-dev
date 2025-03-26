import { MechanicalAssistanceDto } from "../dtos/mechanicalAssistanceDto";
import { MechanicalAssistance } from "../models/mechanicalAssistance";
import ApiService from "../services/api";

export const fetchMechanicalAssistances = async (): Promise<MechanicalAssistance[]> => {
    const apiService = new ApiService();
    
    try {
        const response = await apiService.get<any>(`/mechanical-assistances`);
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
        const response = await apiService.get<any>(`/mechanical-assistances/${mechanicalAssistanceId}`);
        if (response.status === 200) {
            return MechanicalAssistanceDto(response.data);
        } else return undefined;
    } catch (error) {
        console.error(error);
        return undefined;
    }
}