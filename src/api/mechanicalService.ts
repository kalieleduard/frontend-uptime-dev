import { MechanicalServiceDto } from "../dtos/mechanicalServiceDto";
import { MechanicalService } from "../models/mechanicalService";
import { mechanicalServiceToJson } from "../pages/controlTower/maintenanceMonitoring/kanban/components/form/utils/mechanical-service-to-json";
import ApiService from "../services/api";

export const createMechanicalService = async (service: MechanicalService): Promise<MechanicalService | undefined> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.post(`/service`, mechanicalServiceToJson(service));
        if (response.status === 200) {
            return MechanicalServiceDto(response.data);
        } else return undefined;
    } catch (error) {
        console.error(error);
        return undefined;
    }
}

export const updateMechanicalService = async (service: MechanicalService): Promise<MechanicalService | undefined> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.put(`/service/${service.chassis}`, mechanicalServiceToJson(service));
        if (response.status === 200) {
            return MechanicalServiceDto(response.data);
        } else return undefined;
    } catch (error) {
        console.error(error);
        return undefined;
    }
}