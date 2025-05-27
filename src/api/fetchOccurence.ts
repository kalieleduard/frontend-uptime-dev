import ApiService from "../services/api";
import { Occurrence } from "../models/occurrence";
import { OccurrenceDto, SummaryOccurrenceDto } from "../dtos/occurrenceDto";
import useOccurrenceMock from "../pages/controlTower/maintenanceMonitoring/kanban/mocks/occurrenceList.mock";
import { OccurrenceStepEnum } from "../enums/occurrenceStep";

export const fetchOccurenceList = async (
    filters: {
        criticalityFilter?: string | null,
        chassisFilter?: string | null,
        startDateFilter?: string | null,
        endDateFilter?: string | null,
        updateDateFilter?: string | null,
        updateDateFilterEnd?: string | null,
    },
    userRole: 'TOWER' | 'CONSULTANT' | 'MANAGER'
): Promise<Occurrence[]> => {
    const apiService = new ApiService();
    try {
        const createdAtFilter = filters.startDateFilter && filters.endDateFilter ? `&createdStartAt=${filters.startDateFilter}&createdEndAt=${filters.endDateFilter}` : '';
        const updatedAtFilter = filters.updateDateFilter && filters.updateDateFilterEnd ? `&updatedStartAt=${filters.updateDateFilter}&updatedEndAt=${filters.updateDateFilterEnd}` : '';

        const response = await apiService.get<any>(`/occurrence/${userRole}?page=0&size=100${filters.criticalityFilter ? `&criticality=${filters.criticalityFilter}` : ''}${filters.chassisFilter ? `&chassis=${filters.chassisFilter}` : ''}${createdAtFilter}${updatedAtFilter}`);
        if (response.status === 200) {
            useOccurrenceMock.getState().setAllOccurrences(response.data.map(SummaryOccurrenceDto));
            return response.data.map(SummaryOccurrenceDto);
        } else return [];
    } catch (error) {
        console.error(error);
        return [];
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