import ApiService from "../services/api";
import { Occurrence, OccurrenceStep } from "../models/occurrence";
import { OccurrenceDto, OccurrenceStepDto } from "../dtos/occurrenceDto";
import useOccurrenceMock from "../pages/controlTower/maintenanceMonitoring/kanban/mocks/occurrenceList.mock";
import { OccurrenceStepEnum, OccurrenceStepLabelEnum } from "../enums/occurrenceStep";

export const fetchOccurenceList = async (
    filters: {
        criticalityFilter?: string | null,
        chassisFilter?: string | null,
        startDateFilter?: string | null,
        endDateFilter?: string | null,
        updateDateFilter?: string | null,
        updateDateFilterEnd?: string | null,
    }
): Promise<{lastKey?: string | null, items: Occurrence[]}> => {
    const apiService = new ApiService();
    try {
        throw new Error("teste");
        const response = await apiService.get<any>(`/service`);
        if (response.status === 200) {
            return {items: response.data.items.map(OccurrenceDto), lastKey: response.data.lastKey};
        } else return {lastKey: null, items: []};
    } catch (error) {
        console.error(error);
        // return {lastKey: null, items: []};
        await useOccurrenceMock.getState().getOccurrences();
        const mock = useOccurrenceMock.getState().getOccurrenceFiltered(filters);
        return {lastKey: null, items: mock};
    }
}

export const fetchOccurrence = async (occurrenceId: string): Promise<Occurrence | undefined> => {
    const apiService = new ApiService();
    try {
        throw new Error("teste");
        const response = await apiService.get(`/service/${occurrenceId}`);
        if (response.status === 200) {
            return OccurrenceDto(response.data);
        } else return undefined;
    } catch (error) {
        console.error(error);
        // return undefined;
        const mock = useOccurrenceMock.getState().allOccurrences;
        return mock.find((occurrence: Occurrence) => occurrence.id === occurrenceId);
    }
}

export const fetchOccurrenceStep = async (occurrenceId: string, step: OccurrenceStepEnum): Promise<Occurrence | undefined> => {
    const apiService = new ApiService();
    try {
        throw new Error("teste");
        const response = await apiService.get(`/service/${occurrenceId}/step/${step}`);
        if (response.status === 200) {
            return OccurrenceDto(response.data);
        } else return undefined;
    } catch (error) {
        console.error(error);
        // return undefined;
        const mock = useOccurrenceMock.getState().getOccurrence(occurrenceId);
        return mock;
    }
}