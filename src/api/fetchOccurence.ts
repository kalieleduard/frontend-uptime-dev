import ApiService from "../services/api";
import { AverageTimeOccurrenceAnalytics, BigNumberOccurrence, Occurrence, QuantityOccurrenceAnalytics } from "../models/occurrence";
import { OccurrenceDto, SummaryOccurrenceDto } from "../dtos/occurrenceDto";
import { finishedOccurrenceMock } from "../components/kanban/mocks/finishedOccurrenceMock";

export const fetchOccurenceList = async (
    filters: {
        criticalityFilter?: string | null,
        chassisFilter?: string | null,
        startDateFilter?: string | null,
        endDateFilter?: string | null,
        updateDateFilter?: string | null,
        updateDateFilterEnd?: string | null,
    },
    userRole: 'TOWER' | 'CONSULTANT' | 'MANAGER',
    page: number,
    limit: number = 20,
    finalizedFilter?: boolean,
): Promise<Occurrence[]> => {
    const apiService = new ApiService();
    try {
        const createdAtFilter = filters.startDateFilter && filters.endDateFilter ? `&createdStartAt=${filters.startDateFilter}&createdEndAt=${filters.endDateFilter}` : '';
        const updatedAtFilter = filters.updateDateFilter && filters.updateDateFilterEnd ? `&updatedStartAt=${filters.updateDateFilter}&updatedEndAt=${filters.updateDateFilterEnd}` : '';

        const response = await apiService.get<any>(`/occurrence/${userRole}${finalizedFilter ? `/finished` : ''}?page=${page}&size=${limit}${filters.criticalityFilter ? `&criticality=${filters.criticalityFilter}` : ''}${filters.chassisFilter ? `&chassis=${filters.chassisFilter}` : ''}${createdAtFilter}${updatedAtFilter}`);
        if (response.status === 200) {
            return response.data.map(SummaryOccurrenceDto);
        } else return [];
    } catch (error) {
        console.error(error);
        if(finalizedFilter) {
            return finishedOccurrenceMock.items.map(SummaryOccurrenceDto);
        }
        return [];
    }
}

export const fetchOccurrence = async (
    occurrenceId: string,
    userRole: 'TOWER' | 'CONSULTANT' | 'MANAGER',
    finalizedFilter?: boolean,
): Promise<Occurrence | undefined> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get(`/occurrence/${userRole}/${occurrenceId}`);
        if (response.status === 200) {
            return OccurrenceDto(response.data);
        } else return undefined;
    } catch (error) {
        console.error(error);
        if(finalizedFilter) {
            return finishedOccurrenceMock.items.map(OccurrenceDto).find(item => item.id === occurrenceId);
        }
        return undefined;
    }
}

export const fetchQuantityOccurrenceChartAnalytics = async (
    filters: {
        criticalityFilter?: string | null,
        chassisFilter?: string | null,
        startDateFilter?: string | null,
        endDateFilter?: string | null,
        updateDateFilter?: string | null,
        updateDateFilterEnd?: string | null,
    },
    userRole: 'TOWER' | 'CONSULTANT' | 'MANAGER',
    finalizedFilter?: boolean,
): Promise<QuantityOccurrenceAnalytics> => {
    const apiService = new ApiService();
    try {
        const createdAtFilter = filters.startDateFilter && filters.endDateFilter ? `&createdStartAt=${filters.startDateFilter}&createdEndAt=${filters.endDateFilter}` : '';
        const updatedAtFilter = filters.updateDateFilter && filters.updateDateFilterEnd ? `&updatedStartAt=${filters.updateDateFilter}&updatedEndAt=${filters.updateDateFilterEnd}` : '';

        const response = await apiService.get(`/occurrence/analytics/${userRole}/quantity${finalizedFilter ? `/finished` : ''}?${filters.criticalityFilter ? `&criticality=${filters.criticalityFilter}` : ''}${filters.chassisFilter ? `&chassis=${filters.chassisFilter}` : ''}${createdAtFilter}${updatedAtFilter}`);
        if (response.status === 200) {
            return response.data as QuantityOccurrenceAnalytics;
        } else return {
            monthly: {},
            daily: {},
        };
    } catch (error) {
        console.error(error);
        if(finalizedFilter) {
            return finishedOccurrenceMock.quantityOccurrenceChart;
        }
        return {
            monthly: {},
            daily: {},
        };
    }
}

export const fetchAverageTimeOccurrenceAnalytics = async (
    filters: {
        criticalityFilter?: string | null,
        chassisFilter?: string | null,
        startDateFilter?: string | null,
        endDateFilter?: string | null,
        updateDateFilter?: string | null,
        updateDateFilterEnd?: string | null,
    },
    userRole: 'TOWER' | 'CONSULTANT' | 'MANAGER',
    finalizedFilter?: boolean,
): Promise<AverageTimeOccurrenceAnalytics> => {
    const apiService = new ApiService();
    try {
        const createdAtFilter = filters.startDateFilter && filters.endDateFilter ? `&createdStartAt=${filters.startDateFilter}&createdEndAt=${filters.endDateFilter}` : '';
        const updatedAtFilter = filters.updateDateFilter && filters.updateDateFilterEnd ? `&updatedStartAt=${filters.updateDateFilter}&updatedEndAt=${filters.updateDateFilterEnd}` : '';

        const response = await apiService.get(`/occurrence/analytics/${userRole}/average-by-step${finalizedFilter ? `/finished` : ''}?${filters.criticalityFilter ? `&criticality=${filters.criticalityFilter}` : ''}${filters.chassisFilter ? `&chassis=${filters.chassisFilter}` : ''}${createdAtFilter}${updatedAtFilter}`);
        if (response.status === 200) {
            return response.data as AverageTimeOccurrenceAnalytics;
        } else return {};
    } catch (error) {
        if(finalizedFilter) {
            return finishedOccurrenceMock.averageTimeOccurrence;
        }
        console.error(error);
        return {};
    }
}

export const fetchBigNumberOccurrenceAnalytics = async (
    filters: {
        criticalityFilter?: string | null,
        chassisFilter?: string | null,
        startDateFilter?: string | null,
        endDateFilter?: string | null,
        updateDateFilter?: string | null,
        updateDateFilterEnd?: string | null,
    },
    userRole: 'TOWER' | 'CONSULTANT' | 'MANAGER',
    finalizedFilter?: boolean,
): Promise<BigNumberOccurrence> => {
    const apiService = new ApiService();
    try {
        const createdAtFilter = filters.startDateFilter && filters.endDateFilter ? `&createdStartAt=${filters.startDateFilter}&createdEndAt=${filters.endDateFilter}` : '';
        const updatedAtFilter = filters.updateDateFilter && filters.updateDateFilterEnd ? `&updatedStartAt=${filters.updateDateFilter}&updatedEndAt=${filters.updateDateFilterEnd}` : '';

        const response = await apiService.get(`/occurrence/analytics/${userRole}/big-numbers${finalizedFilter ? `/finished` : ''}?${filters.criticalityFilter ? `&criticality=${filters.criticalityFilter}` : ''}${filters.chassisFilter ? `&chassis=${filters.chassisFilter}` : ''}${createdAtFilter}${updatedAtFilter}`);
        if (response.status === 200) {
            return response.data as BigNumberOccurrence;
        } else return {
            totalOfOccurrence: 0,
            totalOfVehicle: 0,
            totalInService: '',
            averageInService: '',
        };
    } catch (error) {
        console.error(error);
        if(finalizedFilter) {
            return finishedOccurrenceMock.bigNumberOccurrence;
        }
        return {
            totalOfOccurrence: 0,
            totalOfVehicle: 0,
            totalInService: '',
            averageInService: '',
        };
    }
}