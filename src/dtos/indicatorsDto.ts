import { OccurrencesInProgressIndicators } from "../models/indicators";

export const OccurrencesInProgressIndicatorsDto = (data: any): OccurrencesInProgressIndicators => {
    return {
        totalOfInProgressOccurrence: data.totalOfInProgressOccurrence,
        totalOfFinishedOccurrence: data.totalOfFinishedOccurrence,
        totalBySteps: data.totalBySteps.map((step: any) => ({
            step: step.step,
            total: step.total
        }))
    }
}