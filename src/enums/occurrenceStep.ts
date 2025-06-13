export enum OccurrenceStepLabelEnum {
  CALL = 'Chamado',
  SCREENING = 'Triagem',
  DISPLACEMENT = 'Deslocamento',
  SECOND_DIAGNOSIS = '2ª diagnose',
  REMOVAL = 'Remoção',
  THIRD_DIAGNOSIS = '3ª diagnose',
  FOURTH_DIAGNOSIS = '4ª diagnose',
  ANALYSIS_WARRANTY = 'Análise e garantia',
  CUSTOMER_OK = 'Ok do cliente',
  PARTS = 'Peças',
  PARTS_IN_TRANSIT = 'Peças em trânsito',
  AWAITING_REPAIR = 'Aguardando reparo',
  REPAIR = 'Reparo',
  RELEASE = 'Liberação',
}

export enum OccurrenceStepEnum {
  CALL = 'TICKE',
  SCREENING = 'TRIAG',
  DISPLACEMENT = 'RELOC',
  SECOND_DIAGNOSIS = 'DIAG2',
  REMOVAL = 'REMOC',
  THIRD_DIAGNOSIS = 'DIAG3',
  FOURTH_DIAGNOSIS = 'DIAG4',
  ANALYSIS_WARRANTY = 'ANGAR',
  CUSTOMER_OK = 'OKCLI',
  PARTS = 'PARTS',
  PARTS_IN_TRANSIT = 'PARINTR',
  AWAITING_REPAIR = 'WAITREP',
  REPAIR = 'REPAIR',
  RELEASE = 'RELEASE',
}

export const getOccurrenceStepLabelByStepValue = (stepValue: string) => {
  const key = Object.keys(OccurrenceStepLabelEnum).find(key => OccurrenceStepEnum[key] === stepValue);
  if (!key) return "";
  return OccurrenceStepLabelEnum[key as keyof typeof OccurrenceStepLabelEnum];
}

export const getOccurrenceStepKeyOfValue = (stepValue: string) => {
  const key = Object.keys(OccurrenceStepEnum).find(key => OccurrenceStepEnum[key] === stepValue);
  if (!key) return "";
  return key;
}