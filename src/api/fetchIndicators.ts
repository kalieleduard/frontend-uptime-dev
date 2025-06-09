import { OccurrencesInProgressIndicatorsDto } from "../dtos/indicatorsDto";
import { OccurrenceStepEnum } from "../enums/occurrenceStep";
import { OccurrencesInProgressIndicators } from "../models/indicators";
import { convertTimeStringToMinutes } from "../utils/dateUtils";
import ApiService from "../services/api";

interface IFilterIndicators {
    customer?: string;
    model?: string;
    emissionStandard?: string;
    state?: string;
    city?: string;
}

export const fetchOccurrencesInProgressQtdIndicators = async (filter: IFilterIndicators): Promise<OccurrencesInProgressIndicators> => {
    const apiService = new ApiService();
    try {
        throw new Error('teste');
        const response = await apiService.get('/indicators/occurrences-in-progress', { params: filter });
        return OccurrencesInProgressIndicatorsDto(response.data);
    } catch (error) {
        console.error(error);
        return {
            totalOfInProgressOccurrence: 0,
            totalOfFinishedOccurrence: 0,
            totalBySteps: []
        };
    }
}

export const fetchOccurrencesInProgressAverageTimeIndicators = async (filter: IFilterIndicators): Promise<OccurrencesInProgressIndicators> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<{ step: string; averageSeconds: number }[]>('/maintenance/steps/average-time', { params: filter });
        return {
            totalOfInProgressOccurrence: (response.data.reduce((acc, curr) => acc + curr.averageSeconds, 0) || 0) * 1000,
            totalOfFinishedOccurrence: 0,
            totalBySteps: response.data.map(item => {
                const step = Object.keys(OccurrenceStepEnum).find(key => OccurrenceStepEnum[key as keyof typeof OccurrenceStepEnum] === item.step);
                return {
                    step: step as OccurrenceStepEnum,
                    total: item.averageSeconds * 1000
                }
            })
        };
    } catch (error) {
        console.error(error);
        return {
            totalOfInProgressOccurrence: 0,
            totalOfFinishedOccurrence: 0,
            totalBySteps: []
        };
    }
}

export const fetchOccurrencesByCustomerIndicators = async (persona: string, filter: IFilterIndicators): Promise<{ name: string, qtd: number, averageTime: number }[]> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any[]>(`/occurrence/analytics/${persona}/stats-by-customer`, { params: { ...filter, vehicle: filter.model } });
        return (response.data ?? []).map((el: any) => {
            const name = Object.keys(el)[0] as string;
            return {
                name,
                qtd: el[name].total,
                averageTime: convertTimeStringToMinutes(el[name].average)
            }
        });
    } catch (error) {
        console.error(error);
        return [];
    }
}

export const fetchOccurrencesByModelIndicators = async (persona: string, filter: IFilterIndicators): Promise<{ name: string, qtd: number, averageTime: number }[]> => {
    const apiService = new ApiService();
    try {
        const createdStartAt = new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0];
        const createdEndAt = new Date(new Date().getFullYear(), 11, 31).toISOString().split('T')[0];
        const response = await apiService.get<any>(`/occurrence/analytics/${persona}/occurrence-by-model`, { params: { createdStartAt, createdEndAt, legislation: filter.emissionStandard, ...filter } });
        return (response.data?.average ?? []).map((el: any) => ({
            name: el.model,
            qtd: el.count,
            averageTime: (response.data?.amount ?? []).find((item: any) => item.model === el.model)?.avg_minutes ?? 0,
        }));
    } catch (error) {
        console.error(error);
        return [];
    }
}

export const fetchOccurrencesByEmissionStandardIndicators = async (persona: string, filter: IFilterIndicators): Promise<{ name: string, qtd: number, averageTime: number }[]> => {
    const apiService = new ApiService();
    try {
        const firstDayOfTheYear = new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0];
        const lastDayOfTheYear = new Date(new Date().getFullYear(), 11, 31).toISOString().split('T')[0];
        const response = await apiService.get<any>(`/occurrence/analytics/${persona}/occurrence-by-legislation`, { params: { createdStartAt: firstDayOfTheYear, createdEndAt: lastDayOfTheYear, ...filter } });
        return (response.data?.amount ?? []).map((el: any) => ({
            name: el.emission_standard,
            qtd: el.count,
            averageTime: (response.data?.average ?? []).find((item: any) => item.emission_standard === el.emission_standard)?.avg_minutes ?? 0,
        }));
    } catch (error) {
        console.error(error);
        return [];
    }
}

export const fetchOccurrencesByStateIndicators = async (persona: string, filter: IFilterIndicators): Promise<{ name: string, qtd: number, averageTime: number }[]> => {
    const apiService = new ApiService();
    try {
        const createdStartAt = new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0];
        const createdEndAt = new Date(new Date().getFullYear(), 11, 31).toISOString().split('T')[0];

        const response = await apiService.get<any>(`/occurrence/analytics/${persona}/occurrence-by-state`, { params: { createdStartAt, createdEndAt, legislation: filter.emissionStandard, ...filter } });
        return (response.data?.amount ?? []).map((el: any) => ({
            name: el.state,
            qtd: el.count,
            averageTime: (response.data?.average ?? []).find((item: any) => item.state === el.state)?.avg_minutes ?? 0,
        }));
    } catch (error) {
        console.error(error);
        return [];
    }
}

export const fetchOccurrencesByCityIndicators = async (persona: string, filter: IFilterIndicators): Promise<{ name: string, qtd: number, averageTime: number }[]> => {
    const apiService = new ApiService();
    try {
        const createdStartAt = new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0];
        const createdEndAt = new Date(new Date().getFullYear(), 11, 31).toISOString().split('T')[0];
        const response = await apiService.get<any>(`/occurrence/analytics/${persona}/occurrence-by-city`, { params: { createdStartAt, createdEndAt, legislation: filter.emissionStandard, ...filter } });
        return (response.data?.amount ?? []).map((el: any) => ({
            name: el.city,
            qtd: el.count,
            averageTime: (response.data?.average ?? []).find((item: any) => item.city === el.city)?.avg_minutes ?? 0,
        }));
    } catch (error) {
        console.error(error);
        return [];
    }
}

export const fetchOccurrencesByGroupIndicators = async (persona: string, filter: IFilterIndicators): Promise<{ group: string, items: { name: string, qtd: number }[] }[]> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any[]>(`/occurrence/analytics/${persona}/stats-by-dealership`, { params: { legislation: filter.emissionStandard, ...filter } });
        return [{
            group: 'Concessionárias',
            items: (response.data ?? []).map((el: any) => {
                const name = Object.keys(el)[0] as string;
                return {
                    name,
                    qtd: el[name].total,
                    averageTime: convertTimeStringToMinutes(el[name].average)
                }
            })
        }];
    } catch (error) {
        console.error(error);
        return [];
    }
}