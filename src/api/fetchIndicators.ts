import { OccurrencesInProgressIndicatorsDto } from "../dtos/indicatorsDto";
import { OccurrenceStepEnum } from "../enums/occurrenceStep";
import { OccurrencesInProgressIndicators } from "../models/indicators";
import ApiService from "../services/api";

import { barChartData, callsByCity, callsByLegislation, callsByModel, callsByState, callsForClients, callByGroup } from "../components/indicators/mocks/indicators-mock";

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
            totalOfInProgressOccurrence: barChartData.reduce((acc, curr) => acc + curr.value, 0),
            totalOfFinishedOccurrence: 0,
            totalBySteps: barChartData.map(item => ({ step: item.step as OccurrenceStepEnum, total: item.value }))
        };
        // return {
        //     totalOfInProgressOccurrence: 0,
        //     totalOfFinishedOccurrence: 0,
        //     totalBySteps: []
        // };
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
            totalOfInProgressOccurrence: barChartData.reduce((acc, curr) => acc + curr.value, 0),
            totalOfFinishedOccurrence: 0,
            totalBySteps: barChartData.map(item => ({ step: item.step as OccurrenceStepEnum, total: item.value }))
        }
        // return {
        //     totalOfInProgressOccurrence: 0,
        //     totalOfFinishedOccurrence: 0,
        //     totalBySteps: []
        // };
    }
}

export const fetchOccurrencesByCustomerIndicators = async (): Promise<{ name: string, qtd: number }[]> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any[]>('/indicators/occurrences-by-customer');
        return (response.data ?? []).map((el: any) => ({ name: el.name, qtd: el.qtd }));
    } catch (error) {
        console.error(error);
        return callsForClients.map(item => ({ name: item.label, qtd: item.value }));
        // return [];
    }
}

export const fetchOccurrencesByModelIndicators = async (): Promise<{ name: string, qtd: number }[]> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any[]>('/indicators/occurrences-by-model');
        return (response.data ?? []).map((el: any) => ({ name: el.name, qtd: el.qtd }));
    } catch (error) {
        console.error(error);
        return callsByModel.map(item => ({ name: item.label, qtd: item.value }));
        // return [];
    }
}

export const fetchOccurrencesByEmissionStandardIndicators = async (): Promise<{ name: string, qtd: number }[]> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any[]>('/indicators/occurrences-by-emission-standard');
        return (response.data ?? []).map((el: any) => ({ name: el.name, qtd: el.qtd }));
    } catch (error) {
        console.error(error);
        return callsByLegislation.map(item => ({ name: item.label, qtd: item.value }));
        // return [];
    }
}

export const fetchOccurrencesByStateIndicators = async (): Promise<{ name: string, qtd: number }[]> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any[]>('/indicators/occurrences-by-state');
        return (response.data ?? []).map((el: any) => ({ name: el.name, qtd: el.qtd }));
    } catch (error) {
        console.error(error);
        return callsByState.map(item => ({ name: item.label, qtd: item.value }));
        // return [];
    }
}

export const fetchOccurrencesByCityIndicators = async (): Promise<{ name: string, qtd: number }[]> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any[]>('/indicators/occurrences-by-city');
        return (response.data ?? []).map((el: any) => ({ name: el.name, qtd: el.qtd }));
    } catch (error) {
        console.error(error);
        return callsByCity.map(item => ({ name: item.label, qtd: item.value }));
        // return [];
    }
}

export const fetchOccurrencesByGroupIndicators = async (): Promise<{ group: string, items: { name: string, qtd: number }[] }[]> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any[]>('/indicators/occurrences-by-group');
        return (response.data ?? []).map((el: any) => ({ group: el.name, items: el.items.map((item: any) => ({ name: item.name, qtd: item.qtd })) }));
    } catch (error) {
        console.error(error);
        return callByGroup.map(group => ({ group: group.grupo, items: group.items.map((item: any) => ({ name: item.name, qtd: item.qtd })) }));
        // return [];
    }
}