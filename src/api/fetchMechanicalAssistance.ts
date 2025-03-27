import { MechanicalAssistanceDto } from "../dtos/mechanicalAssistanceDto";
import { MechanicalAssistance } from "../models/mechanicalAssistance";
import ApiService from "../services/api";
import { fetchDealership } from "./fetchDealerships";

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
            const dealership = response.data.dispatch?.dealershipId ? await fetchDealership(response.data.dispatch?.dealershipId) : null;
            return MechanicalAssistanceDto({...response.data, dealership});
        } else return undefined;
    } catch (error) {
        console.error(error);
        return undefined;
    }
}