import { MechanicalAssistance, MechanicalAssistanceActivation } from "../models/mechanicalAssistance";
import ApiService from "../services/api";

export const openMechanicalAssistance = async (mechanicalAssistance: MechanicalAssistance): Promise<void> => {
    const apiService = new ApiService();

    try {
        await apiService.post<any>(
            `/assistance`, 
            {
                ...mechanicalAssistance,
                "dispatch": mechanicalAssistance.activation ? {
                    "dealershipId": mechanicalAssistance.activation?.dealership.id,
                    "vehicleLocation": {
                        "street": mechanicalAssistance.activation?.vehicleLocation.street,
                        "neighbourhood": mechanicalAssistance.activation?.vehicleLocation.neighbourhood,
                        "city": mechanicalAssistance.activation?.vehicleLocation.city,
                        "state": mechanicalAssistance.activation?.vehicleLocation.state,
                        "latitude": mechanicalAssistance.activation?.vehicleLocation.latitude,
                        "longitude": mechanicalAssistance.activation?.vehicleLocation.longitude
                    }
                } : null
            },
        );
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
        await apiService.put<any>(`/assistance/${mechanicalAssistanceId}/activation`, mechanicalAssistanceActivation);
    } catch (error: any) {
        throw new Error(error.response?.data?.message ?? 'Verifique os dados e tente novamente');
    }
}