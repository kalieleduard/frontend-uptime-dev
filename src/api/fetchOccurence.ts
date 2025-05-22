import ApiService from "../services/api";
import { Occurrence } from "../models/occurrence";
import { OccurrenceDto } from "../dtos/occurrenceDto";
import { occurrenceListMock } from "../pages/controlTower/maintenanceMonitoring/kanban/mocks/occurrenceList.mock";

export const fetchOccurenceList = async (lastKey?: string | null, sortDirection?: string, queryChassis?: string, date?: string, finished?: boolean): Promise<{lastKey?: string | null, items: Occurrence[]}> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any>(`/service?limit=20&lastKey=${lastKey || ''}&sortDirection=${sortDirection || "asc"}&queryChassis=${queryChassis || ""}&date=${date || ""}&state=${finished ? 'FN': 'PD'}`);
        if (response.status === 200) {
            return {items: response.data.items.map(OccurrenceDto), lastKey: response.data.lastKey};
        } else return {lastKey: null, items: []};
    } catch (error) {
        console.error(error);
        // return {lastKey: null, items: []};
        return {lastKey: null, items: occurrenceListMock.map(OccurrenceDto)};
    }
}

export const fetchOccurrence = async (serviceId: string): Promise<Occurrence | undefined> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get(`/service/${serviceId}`);
        if (response.status === 200) {
            return OccurrenceDto(response.data);
        } else return undefined;
    } catch (error) {
        console.error(error);
        // return undefined;
        return occurrenceListMock.map(OccurrenceDto).find((occurrence: Occurrence) => occurrence.id === serviceId);
    }
}

