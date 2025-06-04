import { OccurrenceDto } from "../dtos/occurrenceDto";
import { OccurrenceStepEnum } from "../enums/occurrenceStep";
import { Occurrence } from "../models/occurrence";
import { createOccurrenceJson, occurrenceToJson } from "../components/kanban/components/form/utils/occurrence-to-json";

import ApiService from "../services/api";

export const createOccurrence = async (occurrence: Occurrence): Promise<{ data?: Occurrence; error?: string }> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.post(`/occurrence`, createOccurrenceJson(occurrence));
        if (response.status >= 200 && response.status < 300) {
            return { data: OccurrenceDto(response.data) };
        } else return { error: 'Erro ao criar ocorrência' };
    } catch (error: any) {
        console.error(error);
        if (error?.status === 422) {
            return { error: error.response.data?.message || 'Erro de validação' };
        }
        return { error: 'Erro ao criar ocorrência' };
    }
}

export const updateOccurrence = async (occurrence: Occurrence): Promise<Occurrence | undefined> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.put(`/occurrence/${occurrence.id}`, occurrenceToJson(occurrence));
        if (response.status === 200) {
            return OccurrenceDto(response.data);
        } else return undefined;
    } catch (error) {
        console.error(error);
        return undefined;
    }
}

export const changeOccurrenceStep = async (occurrence: Occurrence, toStep: OccurrenceStepEnum): Promise<void> => {
    const apiService = new ApiService();
    await apiService.put(`/occurrence/${occurrence.id}/step/${toStep}`, {});
}

export const finishOccurrence = async (occurrence: Occurrence): Promise<void> => {
    const apiService = new ApiService();
    await apiService.put(`/occurrence/${occurrence.id}/finalized`, {});
}