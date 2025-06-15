import ApiService from "../services/api";
import { AverageTimeOccurrenceAnalytics, BigNumberOccurrence, Occurrence, QuantityOccurrenceAnalytics } from "../models/occurrence";
import { OccurrenceDto, SummaryOccurrenceDto } from "../dtos/occurrenceDto";
import { OccurrenceStepEnum } from "../enums/occurrenceStep";

export const fetchOccurenceList = async (
    filters: {
        criticalityFilter?: string | null,
        chassisFilter?: string | null,
        chassisListFilter?: string[] | null,
        startDateFilter?: string | null,
        endDateFilter?: string | null,
        updateDateFilter?: string | null,
        updateDateFilterEnd?: string | null,
    },
    userRole: 'TOWER' | 'CONSULTANT' | 'MANAGER' | 'PARTNERSHIP',
    page: number,
    limit: number = 20,
    finalizedFilter?: boolean,
): Promise<Occurrence[]> => {
    const apiService = new ApiService();
    try {
        const createdAtFilter = filters.startDateFilter && filters.endDateFilter ? `&createdStartAt=${filters.startDateFilter}&createdEndAt=${filters.endDateFilter}` : '';
        const updatedAtFilter = filters.updateDateFilter && filters.updateDateFilterEnd ? `&updatedStartAt=${filters.updateDateFilter}&updatedEndAt=${filters.updateDateFilterEnd}` : '';

        const response = await apiService.post<any>(
            `/occurrence/list/${userRole}${finalizedFilter ? '/finished' : ''}?page=${page}&size=${limit}${filters.criticalityFilter ? `&criticality=${filters.criticalityFilter}` : ''}${filters.chassisFilter ? `&chassis=${filters.chassisFilter}` : ''}${createdAtFilter}${updatedAtFilter}`,
            { chassisList: filters.chassisListFilter }
        );
        if (response.status === 200) {
            return response.data.map(SummaryOccurrenceDto);
        } else return [];
    } catch (error) {
        console.error(error);
        return [];
    }
}

export const fetchOccurrence = async (
    occurrenceId: string,
    userRole: 'TOWER' | 'CONSULTANT' | 'MANAGER' | 'PARTNERSHIP',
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
        return undefined;
    }
}

export const fetchQuantityOccurrenceChartAnalytics = async (
    filters: {
        criticalityFilter?: string | null,
        chassisFilter?: string | null,
        chassisListFilter?: string[] | null,
        startDateFilter?: string | null,
        endDateFilter?: string | null,
        updateDateFilter?: string | null,
        updateDateFilterEnd?: string | null,
    },
    userRole: 'TOWER' | 'CONSULTANT' | 'MANAGER' | 'PARTNERSHIP',
    finalizedFilter?: boolean,
): Promise<QuantityOccurrenceAnalytics> => {
    const apiService = new ApiService();
    try {
        const createdAtFilter = filters.startDateFilter && filters.endDateFilter ? `&createdStartAt=${filters.startDateFilter}&createdEndAt=${filters.endDateFilter}` : '';
        const updatedAtFilter = filters.updateDateFilter && filters.updateDateFilterEnd ? `&updatedStartAt=${filters.updateDateFilter}&updatedEndAt=${filters.updateDateFilterEnd}` : '';

        const response = await apiService.post(
            `/occurrence/analytics/${userRole}/quantity${finalizedFilter ? `/finished` : ''}?${filters.criticalityFilter ? `&criticality=${filters.criticalityFilter}` : ''}${filters.chassisFilter ? `&chassis=${filters.chassisFilter}` : ''}${createdAtFilter}${updatedAtFilter}`,
            { chassisList: filters.chassisListFilter }
        );
        if (response.status === 200) {
            return response.data as QuantityOccurrenceAnalytics;
        } else return {
            monthly: {},
            daily: {},
        };
    } catch (error) {
        console.error(error);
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
        chassisListFilter?: string[] | null,
        startDateFilter?: string | null,
        endDateFilter?: string | null,
        updateDateFilter?: string | null,
        updateDateFilterEnd?: string | null,
    },
    userRole: 'TOWER' | 'CONSULTANT' | 'MANAGER' | 'PARTNERSHIP',
    finalizedFilter?: boolean,
): Promise<AverageTimeOccurrenceAnalytics> => {
    const apiService = new ApiService();
    try {
        const createdAtFilter = filters.startDateFilter && filters.endDateFilter ? `&createdStartAt=${filters.startDateFilter}&createdEndAt=${filters.endDateFilter}` : '';
        const updatedAtFilter = filters.updateDateFilter && filters.updateDateFilterEnd ? `&updatedStartAt=${filters.updateDateFilter}&updatedEndAt=${filters.updateDateFilterEnd}` : '';

        const response = await apiService.post(
            `/occurrence/analytics/${userRole}/average-by-step${finalizedFilter ? `/finished` : ''}?${filters.criticalityFilter ? `&criticality=${filters.criticalityFilter}` : ''}${filters.chassisFilter ? `&chassis=${filters.chassisFilter}` : ''}${createdAtFilter}${updatedAtFilter}`,
            { chassisList: filters.chassisListFilter }
        );
        if (response.status === 200) {
            return response.data as AverageTimeOccurrenceAnalytics;
        } else return {};
    } catch (error) {
        console.error(error);
        return {};
    }
}

export const fetchBigNumberOccurrenceAnalytics = async (
    filters: {
        criticalityFilter?: string | null,
        chassisFilter?: string | null,
        chassisListFilter?: string[] | null,
        startDateFilter?: string | null,
        endDateFilter?: string | null,
        updateDateFilter?: string | null,
        updateDateFilterEnd?: string | null,
    },
    userRole: 'TOWER' | 'CONSULTANT' | 'MANAGER' | 'PARTNERSHIP',
    finalizedFilter?: boolean,
): Promise<BigNumberOccurrence> => {
    const apiService = new ApiService();
    try {
        const createdAtFilter = filters.startDateFilter && filters.endDateFilter ? `&createdStartAt=${filters.startDateFilter}&createdEndAt=${filters.endDateFilter}` : '';
        const updatedAtFilter = filters.updateDateFilter && filters.updateDateFilterEnd ? `&updatedStartAt=${filters.updateDateFilter}&updatedEndAt=${filters.updateDateFilterEnd}` : '';

        const response = await apiService.post(
            `/occurrence/analytics/${userRole}/big-numbers${finalizedFilter ? `/finished` : ''}?${filters.criticalityFilter ? `&criticality=${filters.criticalityFilter}` : ''}${filters.chassisFilter ? `&chassis=${filters.chassisFilter}` : ''}${createdAtFilter}${updatedAtFilter}`,
            { chassisList: filters.chassisListFilter }
        );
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
        return {
            totalOfOccurrence: 0,
            totalOfVehicle: 0,
            totalInService: '',
            averageInService: '',
        };
    }
}

export const fetchOccurrenceStepAvailable = async (persona: 'TOWER' | 'CONSULTANT' | 'MANAGER' | 'PARTNERSHIP'): Promise<OccurrenceStepEnum[]> => {
    const apiService = new ApiService();
    try {
        throw new Error('teste');
        const response = await apiService.get(`/occurrence/step/available/${persona}`);
        if (response.status === 200) {
            return response.data as OccurrenceStepEnum[];
        } else return [];
    } catch (error) {
        console.error(error);
        // if (persona === 'PARTNERSHIP')
        //     return ['TICKE', 'TRIAG', 'RELOC', 'DIAG2', 'REMOC'].map(step => step as OccurrenceStepEnum);
        return Object.values(OccurrenceStepEnum);
    }
}