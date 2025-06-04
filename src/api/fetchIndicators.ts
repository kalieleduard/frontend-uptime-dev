import { OccurrencesInProgressIndicatorsDto } from "../dtos/indicatorsDto";
import { OccurrencesInProgressIndicators } from "../models/indicators";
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
        const response = await apiService.get('/indicators/occurrences-in-progress-by-steps', { params: filter });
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

export const fetchOccurrencesByCustomerIndicators = async (): Promise<{ name: string, qtd: number }[]> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any[]>('/indicators/occurrences-by-customer');
        return (response.data ?? []).map((el: any) => ({ name: el.name, qtd: el.qtd }));
    } catch (error) {
        console.error(error);
        return [];
    }
}

export const fetchOccurrencesByModelIndicators = async (): Promise<{ name: string, qtd: number }[]> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any[]>('/indicators/occurrences-by-model');
        return (response.data ?? []).map((el: any) => ({ name: el.name, qtd: el.qtd }));
    } catch (error) {
        console.error(error);
        return [];
    }
}

export const fetchOccurrencesByEmissionStandardIndicators = async (): Promise<{ name: string, qtd: number }[]> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any[]>('/indicators/occurrences-by-emission-standard');
        return (response.data ?? []).map((el: any) => ({ name: el.name, qtd: el.qtd }));
    } catch (error) {
        console.error(error);
        return [];
    }
}

export const fetchOccurrencesByStateIndicators = async (): Promise<{ name: string, qtd: number }[]> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any[]>('/indicators/occurrences-by-state');
        return (response.data ?? []).map((el: any) => ({ name: el.name, qtd: el.qtd }));
    } catch (error) {
        console.error(error);
        return [];
    }
}

export const fetchOccurrencesByCityIndicators = async (): Promise<{ name: string, qtd: number }[]> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any[]>('/indicators/occurrences-by-city');
        return (response.data ?? []).map((el: any) => ({ name: el.name, qtd: el.qtd }));
    } catch (error) {
        console.error(error);
        return [];
    }
}