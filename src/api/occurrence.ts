import { OccurrenceDto } from "../dtos/occurrenceDto";
import { Occurrence } from "../models/occurrence";
import { occurrenceToJson } from "../pages/controlTower/maintenanceMonitoring/kanban/components/form/utils/occurrence-to-json";

import ApiService from "../services/api";

export const createOccurrence = async (service: Occurrence): Promise<Occurrence | undefined> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.post(`/service`, occurrenceToJson(service));
        if (response.status === 200) {
            return OccurrenceDto(response.data);
        } else return undefined;
    } catch (error) {
        console.error(error);
        return undefined;
    }
}

export const updateOccurrence = async (service: Occurrence): Promise<Occurrence | undefined> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.put(`/service/${service.vehicleChassis}`, occurrenceToJson(service));
        if (response.status === 200) {
            return OccurrenceDto(response.data);
        } else return undefined;
    } catch (error) {
        console.error(error);
        return undefined;
    }
}