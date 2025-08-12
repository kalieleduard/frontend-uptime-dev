// imports existentes...
import { OccurrenceStepEnum } from "../enums/occurrenceStep";

// === NOVO: payload cru da API ===
export interface OccurrenceStepApi {
  stepId: string;
  report: string | null;
  observation: string | null;
  dtStart: string; // ISO (sem Z na sua API)
  dtEnd: string | null; // ISO (sem Z)
  latest: number;
  estimatedTime: string | null;
  updatedBy?: string | null;
  updatedByUuid?: string | null;
  updatedAt?: string | null; // ISO (sem Z)
}

// seu OccurrenceStep (UI) já deve existir; se não, algo assim:
export interface OccurrenceStep {
  id?: string; // torne opcional se a API não manda uuid por step
  name: string;
  step: OccurrenceStepEnum;
  report?: string | null;
  observation?: string | null;
  dtStart?: Date;
  dtEnd?: Date | null;
  estimatedTime?: string | null;
  latest: number;
  updatedBy?: string | null;
  updatedAt?: Date | null;
  updatedByUuid?: string | null;
  logs?: Array<{
    startDate: Date;
    endDate: Date | null;
    checkInBy?: string | null;
    checkInByUuid?: string | null;
    checkOutBy?: string | null;
    checkOutByUuid?: string | null;
  }>;
}

export interface OccurrencesInProgressIndicators {
  totalOfInProgressOccurrence: number;
  totalOfFinishedOccurrence: number;
  totalBySteps: Array<{
    step: OccurrenceStepEnum;
    total: number;
  }>;
}
