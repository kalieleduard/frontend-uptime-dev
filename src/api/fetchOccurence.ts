import ApiService from "../services/api";
import { AverageTimeOccurrenceAnalytics, BigNumberOccurrence, Occurrence, QuantityOccurrenceAnalytics } from "../models/occurrence";
import { OccurrenceDto, SummaryOccurrenceDto } from "../dtos/occurrenceDto";
import { OccurrenceStepEnum } from "../enums/occurrenceStep";

export const fetchOccurenceList = async (
    filters: {
        criticalityFilter?: string | null,
        typeFilter?: string | null,
        chassisFilter?: string | null,
        chassisListFilter?: string[] | null,
        startDateFilter?: string | null,
        endDateFilter?: string | null,
        updateDateFilter?: string | null,
        updateDateFilterEnd?: string | null,
        dealershipFilter?: string | null,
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

        // CHAMEVOLKS type filter
        let [accountId, typeFilter] = ['', filters.typeFilter];
        if (typeFilter && typeFilter.includes('CHAMEVOLKS')) {
            typeFilter = typeFilter.split('_')[1];
            accountId = import.meta.env.VITE_CONTROL_TOWER_ID;
        }

        const response = await apiService.post<any>(
            `/occurrence/list/${userRole}${finalizedFilter ? '/finished' : ''}?page=${page}&size=${limit}${filters.criticalityFilter ? `&criticality=${filters.criticalityFilter}` : ''}${typeFilter ? `&occurrenceType=${typeFilter}` : ''}${accountId ? `&createdByUuid=${accountId}` : ''}${filters.chassisFilter ? `&chassis=${filters.chassisFilter}` : ''}${createdAtFilter}${updatedAtFilter}${filters.dealershipFilter ? `&dealershipDn=${filters.dealershipFilter}` : ''}`,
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

export const fetchOccurrenceListByScheduleIds = async (userRole: 'TOWER' | 'CONSULTANT' | 'MANAGER' | 'PARTNERSHIP', scheduleIds: string[]): Promise<Occurrence[]> => {
    const apiService = new ApiService();
    const response = await apiService.post<any>(`/occurrence/list/${userRole}/by-schedule-ids`, { scheduleIds });
    if (response.status === 200) {
        return response.data.map(SummaryOccurrenceDto);
    } else return [];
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
        typeFilter?: string | null,
        dealershipFilter?: string | null,
    },
    userRole: 'TOWER' | 'CONSULTANT' | 'MANAGER' | 'PARTNERSHIP',
    finalizedFilter?: boolean,
): Promise<QuantityOccurrenceAnalytics> => {
    const apiService = new ApiService();
    try {
        const createdAtFilter = filters.startDateFilter && filters.endDateFilter ? `&createdStartAt=${filters.startDateFilter}&createdEndAt=${filters.endDateFilter}` : '';
        const updatedAtFilter = filters.updateDateFilter && filters.updateDateFilterEnd ? `&updatedStartAt=${filters.updateDateFilter}&updatedEndAt=${filters.updateDateFilterEnd}` : '';

        // CHAMEVOLKS type filter
        let [accountId, typeFilter] = ['', filters.typeFilter];
        if (typeFilter && typeFilter.includes('CHAMEVOLKS')) {
            typeFilter = typeFilter.split('_')[1];
            accountId = import.meta.env.VITE_CONTROL_TOWER_ID;
        }

        const response = await apiService.post(
            `/occurrence/analytics/${userRole}/quantity${finalizedFilter ? `/finished` : ''}?${filters.criticalityFilter ? `&criticality=${filters.criticalityFilter}` : ''}${typeFilter ? `&occurrenceType=${typeFilter}` : ''}${accountId ? `&createdByUuid=${accountId}` : ''}${filters.chassisFilter ? `&chassis=${filters.chassisFilter}` : ''}${createdAtFilter}${updatedAtFilter}${filters.dealershipFilter ? `&dealershipDn=${filters.dealershipFilter}` : ''}`,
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
        typeFilter?: string | null,
        dealershipFilter?: string | null,
    },
    userRole: 'TOWER' | 'CONSULTANT' | 'MANAGER' | 'PARTNERSHIP',
    finalizedFilter?: boolean,
): Promise<AverageTimeOccurrenceAnalytics> => {
    const apiService = new ApiService();
    try {
        const createdAtFilter = filters.startDateFilter && filters.endDateFilter ? `&createdStartAt=${filters.startDateFilter}&createdEndAt=${filters.endDateFilter}` : '';
        const updatedAtFilter = filters.updateDateFilter && filters.updateDateFilterEnd ? `&updatedStartAt=${filters.updateDateFilter}&updatedEndAt=${filters.updateDateFilterEnd}` : '';

        // CHAMEVOLKS type filter
        let [accountId, typeFilter] = ['', filters.typeFilter];
        if (typeFilter && typeFilter.includes('CHAMEVOLKS')) {
            typeFilter = typeFilter.split('_')[1];
            accountId = import.meta.env.VITE_CONTROL_TOWER_ID;
        }

        const response = await apiService.post(
            `/occurrence/analytics/${userRole}/average-by-step${finalizedFilter ? `/finished` : ''}?${filters.criticalityFilter ? `&criticality=${filters.criticalityFilter}` : ''}${typeFilter ? `&occurrenceType=${typeFilter}` : ''}${accountId ? `&createdByUuid=${accountId}` : ''}${filters.chassisFilter ? `&chassis=${filters.chassisFilter}` : ''}${createdAtFilter}${updatedAtFilter}${filters.dealershipFilter ? `&dealershipDn=${filters.dealershipFilter}` : ''}`,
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
        typeFilter?: string | null,
        dealershipFilter?: string | null,
    },
    userRole: 'TOWER' | 'CONSULTANT' | 'MANAGER' | 'PARTNERSHIP',
    finalizedFilter?: boolean,
): Promise<BigNumberOccurrence> => {
    const apiService = new ApiService();
    try {
        const createdAtFilter = filters.startDateFilter && filters.endDateFilter ? `&createdStartAt=${filters.startDateFilter}&createdEndAt=${filters.endDateFilter}` : '';
        const updatedAtFilter = filters.updateDateFilter && filters.updateDateFilterEnd ? `&updatedStartAt=${filters.updateDateFilter}&updatedEndAt=${filters.updateDateFilterEnd}` : '';

        // CHAMEVOLKS type filter
        let [accountId, typeFilter] = ['', filters.typeFilter];
        if (typeFilter && typeFilter.includes('CHAMEVOLKS')) {
            typeFilter = typeFilter.split('_')[1];
            accountId = import.meta.env.VITE_CONTROL_TOWER_ID;
        }

        const response = await apiService.post(
            `/occurrence/analytics/${userRole}/big-numbers${finalizedFilter ? `/finished` : ''}?${filters.criticalityFilter ? `&criticality=${filters.criticalityFilter}` : ''}${typeFilter ? `&occurrenceType=${typeFilter}` : ''}${accountId ? `&createdByUuid=${accountId}` : ''}${filters.chassisFilter ? `&chassis=${filters.chassisFilter}` : ''}${createdAtFilter}${updatedAtFilter}${filters.dealershipFilter ? `&dealershipDn=${filters.dealershipFilter}` : ''}`,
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

export const fetchOccurrenceStepAvailable = async (): Promise<OccurrenceStepEnum[]> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get(`/users/permissions/occurrence`);
        if (response.status === 200) {
            return Object.keys(response.data ?? {})
                .map((step: any) => ({ step: step, value: (response.data as any)[step] }))
                // .filter((step: any) => step.value === 'W')
                .map((step: any) => step.step)
                .sort((a: string, b: string) => {
                    const steps = Object.values(OccurrenceStepEnum);
                    return steps.indexOf(a as OccurrenceStepEnum) - steps.indexOf(b as OccurrenceStepEnum);
                });
        } else return [];
    } catch (error) {
        console.error(error);
        return [];
    }
}