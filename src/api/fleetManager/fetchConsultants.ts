import { dealershipConsultantDto } from "../../dtos/fleetManager/dealershipDto";
import { DealershipConsultant } from "../../models/fleetManager/dealership";
import ApiService from "../../services/api";

export const fetchConsultants = async (): Promise<DealershipConsultant[]> => {
    const apiService = new ApiService();
    
    try {
        const response = await apiService.get<any>(`/users/consultants?date=${new Date().toISOString().split('T')[0]}`);
        if (response.status === 200) {
            return response.data.map(dealershipConsultantDto);
        } else return [];
    } catch (error) {
        console.error(error);
        return [];
    }
}