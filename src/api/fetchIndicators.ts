import { OccurrencesInProgressIndicatorsDto } from "../dtos/indicatorsDto";
import { OccurrencesInProgressIndicators } from "../models/indicators";
import ApiService from "../services/api";

export const fetchOccurrencesInProgressQtdIndicators = async (): Promise<OccurrencesInProgressIndicators> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get('/indicators/occurrences-in-progress');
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

export const fetchOccurrencesInProgressAverageTimeIndicators = async (): Promise<OccurrencesInProgressIndicators> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get('/indicators/occurrences-in-progress-by-steps');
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