import { MechanicalAssistance, MechanicalAssistanceActivation } from "../models/mechanicalAssistance";
import ApiService from "../services/api";

export const openMechanicalAssistance = async (mechanicalAssistance: MechanicalAssistance): Promise<void> => {
    const apiService = new ApiService();

    try {
        await apiService.post<any>(`/mechanical-assistance`, mechanicalAssistance);
    } catch (error: any) {
        throw new Error(error.response?.data?.message ?? 'Verifique os dados e tente novamente');
    }
}

export const updateMechanicalAssistanceActivation = async (
    mechanicalAssistanceId: string,
    mechanicalAssistanceActivation: MechanicalAssistanceActivation
): Promise<void> => {
    const apiService = new ApiService();

    try {
        await apiService.put<any>(`/mechanical-assistance/${mechanicalAssistanceId}/activation`, mechanicalAssistanceActivation);
    } catch (error: any) {
        throw new Error(error.response?.data?.message ?? 'Verifique os dados e tente novamente');
    }
}