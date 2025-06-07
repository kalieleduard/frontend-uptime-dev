import { OccurrenceStepEnum } from "../enums/occurrenceStep";

export interface OccurrencesInProgressIndicators {
    totalOfInProgressOccurrence: number;
    totalOfFinishedOccurrence: number;
    totalBySteps: {
        step: OccurrenceStepEnum;
        total: number;
    }[]
}