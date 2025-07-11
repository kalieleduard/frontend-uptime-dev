import { OccurrenceStepEnum, OccurrenceStepLabelEnum } from "../enums/occurrenceStep";
import { convertTimeStringToMinutes } from "../utils/dateUtils";
import ApiService from "../services/api";

interface IFilterIndicators {
    stepType?: string;
    customer?: string;
    model?: string;
    emissionStandard?: string;
    state?: string;
    city?: string;
}

export interface IInProgressIndicators {
    finishedQtd: number;
    finishedAverageTime: number;
    inProgressQtd: number;
    inProgressAverageTime: number;
    chassisList: string[]
}

export const fetchOccurrencesInProgressIndicators = async (persona: string, filter: IFilterIndicators): Promise<{ name: string, qtd: number, averageTime: number, chassisList: [] }[]> => {
    const apiService = new ApiService();
    try {
        const createdStartAt = new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0];
        const createdEndAt = new Date(new Date().getFullYear(), 11, 31).toISOString().split('T')[0];

        const response = await apiService.get<any>(`/occurrence/analytics/${persona}/occurrence-by-step`, { params: { createdStartAt, createdEndAt, legislation: filter.emissionStandard, ...filter } });

        return Object.keys(OccurrenceStepLabelEnum).map(key => {
            const stepFound = (response.data?.amount ?? []).find((el: any) => el.id_step === OccurrenceStepEnum[key as keyof typeof OccurrenceStepEnum]);
            if(!stepFound) {
                return {
                    name: OccurrenceStepLabelEnum[key as keyof typeof OccurrenceStepLabelEnum],
                    qtd: 0,
                    averageTime: null,
                    chassisList: []
                }
            }
            const stepKey = Object.keys(OccurrenceStepLabelEnum).find(key => OccurrenceStepEnum[key as keyof typeof OccurrenceStepLabelEnum] === stepFound.id_step);
            return {
                name: OccurrenceStepLabelEnum[stepKey as keyof typeof OccurrenceStepLabelEnum],
                qtd: stepFound.count,
                averageTime: (response.data?.average ?? []).find((item: any) => item.id_step === stepFound.id_step)?.avg_minutes ?? 0,
                chassisList: stepFound.chassis_list
            }
        });
    } catch (error) {
        console.error(error);
        return [];
    }
}

export const fetchOccurrencesInProgressTotaisIndicators = async (persona: string, filter: IFilterIndicators): Promise<IInProgressIndicators> => {
    const apiService = new ApiService();
    try {
        const createdStartAt = new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0];
        const createdEndAt = new Date(new Date().getFullYear(), 11, 31).toISOString().split('T')[0];

        const response = await apiService.get<any>(`/occurrence/analytics/${persona}/occurrence-totals`, { params: { createdStartAt, createdEndAt, legislation: filter.emissionStandard, ...filter } });

        return {
            finishedQtd: response.data?.total_finished_count ?? 0,
            finishedAverageTime: response.data?.total_finished_avg_minutes ?? 0,
            inProgressQtd: response.data?.total_in_progress_count ?? 0,
            inProgressAverageTime: response.data?.total_in_progress_avg_minutes ?? 0,
            chassisList: response.data?.chassis_list ?? []
        };
    } catch (error) {
        console.error(error);
        return {
            finishedQtd: 0,
            finishedAverageTime: 0,
            inProgressQtd: 0,
            inProgressAverageTime: 0,
            chassisList: []
        };
    }
}

export const fetchOccurrencesByCustomerIndicators = async (persona: string, filter: IFilterIndicators): Promise<{ name: string, qtd: number, averageTime: number, chassisList: [] }[]> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any[]>(`/occurrence/analytics/${persona}/stats-by-customer`, { params: { ...filter, vehicle: filter.model } });
        return (response.data ?? []).map((el: any) => {
            const name = Object.keys(el)[0] as string;
            return {
                name,
                qtd: el[name].total,
                averageTime: convertTimeStringToMinutes(el[name].average),
                chassisList: el[name].chassisList
            }
        });
    } catch (error) {
        console.error(error);
        return [];
    }
}

export const fetchOccurrencesByModelIndicators = async (persona: string, filter: IFilterIndicators): Promise<{ name: string, qtd: number, averageTime: number, chassisList: [] }[]> => {
    const apiService = new ApiService();
    try {
        const createdStartAt = new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0];
        const createdEndAt = new Date(new Date().getFullYear(), 11, 31).toISOString().split('T')[0];
        const response = await apiService.get<any>(`/occurrence/analytics/${persona}/occurrence-by-model`, { params: { createdStartAt, createdEndAt, legislation: filter.emissionStandard, ...filter } });
        return (response.data?.average ?? []).map((el: any) => ({
            name: el.model,
            qtd: el.count,
            averageTime: (response.data?.amount ?? []).find((item: any) => item.model === el.model)?.avg_minutes ?? 0,
            chassisList: el.chassis_list
        }));
    } catch (error) {
        console.error(error);
        return [];
    }
}

export const fetchOccurrencesByEmissionStandardIndicators = async (persona: string, filter: IFilterIndicators): Promise<{ name: string, qtd: number, averageTime: number, chassisList: [] }[]> => {
    const apiService = new ApiService();
    try {
        const firstDayOfTheYear = new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0];
        const lastDayOfTheYear = new Date(new Date().getFullYear(), 11, 31).toISOString().split('T')[0];
        const response = await apiService.get<any>(`/occurrence/analytics/${persona}/occurrence-by-legislation`, { params: { createdStartAt: firstDayOfTheYear, createdEndAt: lastDayOfTheYear, ...filter } });
        return (response.data?.amount ?? []).map((el: any) => ({
            name: el.emission_standard,
            qtd: el.count,
            averageTime: (response.data?.average ?? []).find((item: any) => item.emission_standard === el.emission_standard)?.avg_minutes ?? 0,
            chassisList: el.chassis_list
        }));
    } catch (error) {
        console.error(error);
        return [];
    }
}

export const fetchOccurrencesByStateIndicators = async (persona: string, filter: IFilterIndicators): Promise<{ name: string, qtd: number, averageTime: number, chassisList: [] }[]> => {
    const apiService = new ApiService();
    try {
        const createdStartAt = new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0];
        const createdEndAt = new Date(new Date().getFullYear(), 11, 31).toISOString().split('T')[0];

        const response = await apiService.get<any>(`/occurrence/analytics/${persona}/occurrence-by-state`, { params: { createdStartAt, createdEndAt, legislation: filter.emissionStandard, ...filter } });
        return (response.data?.amount ?? []).map((el: any) => ({
            name: el.state,
            qtd: el.count,
            averageTime: (response.data?.average ?? []).find((item: any) => item.state === el.state)?.avg_minutes ?? 0,
            chassisList: el.chassis_list
        }));
    } catch (error) {
        console.error(error);
        return [];
    }
}

export const fetchOccurrencesByCityIndicators = async (persona: string, filter: IFilterIndicators): Promise<{ name: string, qtd: number, averageTime: number, chassisList: [] }[]> => {
    const apiService = new ApiService();
    try {
        const createdStartAt = new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0];
        const createdEndAt = new Date(new Date().getFullYear(), 11, 31).toISOString().split('T')[0];
        const response = await apiService.get<any>(`/occurrence/analytics/${persona}/occurrence-by-city`, { params: { createdStartAt, createdEndAt, legislation: filter.emissionStandard, ...filter } });
        return (response.data?.amount ?? []).map((el: any) => ({
            name: el.city,
            qtd: el.count,
            averageTime: (response.data?.average ?? []).find((item: any) => item.city === el.city)?.avg_minutes ?? 0,
            chassisList: el.chassis_list
        }));
    } catch (error) {
        console.error(error);
        return [];
    }
}

export const fetchOccurrencesByGroupIndicators = async (persona: string, filter: IFilterIndicators): Promise<{ group: string, items: { name: string, qtd: number, averageTime: number, chassisList: [] }[], total: number, averageTime: number }[]> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any[]>(`/occurrence/analytics/${persona}/stats-by-dealership`, { params: { legislation: filter.emissionStandard, ...filter } });
        return (response.data ?? []).map((el: any) => {
            const key = Object.keys(el)[0] as string;
            return {
                group: key,
                items: el[key].dealerships.map((item: any) => ({
                    name: item.name,
                    qtd: item.total,
                    averageTime: item.average,
                    chassisList: item.chassis_list
                })),
                total: el[key].total,
                averageTime: el[key].average
            }
        });
    } catch (error) {
        console.error(error);
        return [];
    }
}