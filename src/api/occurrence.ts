import { OccurrenceDto } from "../dtos/occurrenceDto";
import { OccurrenceStepEnum } from "../enums/occurrenceStep";
import { Occurrence } from "../models/occurrence";
import { mockOccurrenceToJson, occurrenceToJson } from "../pages/controlTower/maintenanceMonitoring/kanban/components/form/utils/occurrence-to-json";
import useOccurrenceMock from "../pages/controlTower/maintenanceMonitoring/kanban/mocks/occurrenceList.mock";

import ApiService from "../services/api";

export const createOccurrence = async (occurrence: Occurrence): Promise<Occurrence | undefined> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.post(`/occurrence`, occurrenceToJson(occurrence));
        if (response.status === 200) {
            return OccurrenceDto(response.data);
        } else return undefined;
    } catch (error) {
        console.error(error);
        return undefined;
    }
}

export const updateOccurrence = async (occurrence: Occurrence): Promise<Occurrence | undefined> => {
    const apiService = new ApiService();
    try {
        throw new Error("teste");
        const response = await apiService.put(`/service/${occurrence.vehicleChassis}`, mockOccurrenceToJson(occurrence));
        if (response.status === 200) {
            return OccurrenceDto(response.data);
        } else return undefined;
    } catch (error) {
        console.error(error);
        // return undefined;
        useOccurrenceMock.getState().updateOccurrence(occurrence);
        return occurrence;
    }
}

export const changeOccurrenceStep = async (occurrence: Occurrence, toStep: OccurrenceStepEnum, userRole: 'TOWER' | 'CONSULTANT' | 'MANAGER'): Promise<void> => {
    const apiService = new ApiService();
    await apiService.patch(`/occurrence/${userRole}/${occurrence.id}/step/${toStep}`, { });
}