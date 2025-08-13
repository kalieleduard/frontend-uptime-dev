import {
  OccurrenceStepEnum,
  OccurrenceStepLabelEnum,
} from "../enums/occurrenceStep";
import { OccurrenceStepApi } from "./indicators";
import { ServiceBaySchedule } from "./serviceBay";

export interface OccurrenceStep {
  id?: string;
  name?: OccurrenceStepLabelEnum;
  step?: OccurrenceStepEnum;
  report?: string; // Relato - exibir o relato de todas as etapas
  observation?: string; // Observações (ABERTO, OPCIONAL)
  dtStart?: Date;
  dtEnd?: Date | null;
  estimatedTime?: string; // Tempo Estimado para conclusão da Etapa (ABERTO, OPCIONAL)
  latest: number; // Latest step
  updatedBy?: string;
  updatedAt?: Date;
  updatedByUuid?: string;
  logs?: OccurrenceStepLog[];
}

export interface OccurrenceStepLog {
  startDate: Date;
  endDate: Date;
  checkInBy?: string;
  checkInByUuid?: string;
  checkOutBy?: string;
  checkOutByUuid?: string;
}

export interface OccurrenceModule {
  id?: string;
  name: string; // Módulo/SPN/FMI (Tabela) - Digitável ou importar do RIO
  spn: string; // Módulo/SPN/FMI (Tabela) - Digitável ou importar do RIO
  fmi: string; // Módulo/SPN/FMI (Tabela) - Digitável ou importar do RIO
  disabled?: boolean;
}

export interface OccurrencePartOrder {
  id?: string;
  number: string;
  status?: string;
  date?: Date;
}

export interface OccurrencePartOrderPart {
  id?: string;
  partNumber: string | { code: string; description: string }; // Peças - LISTA DE PART-NUMBER E QUANTIDADE - (ABERTO, OBRIGATÓRIO)
  quantity: string; // Quantidade (ABERTO, OBRIGATÓRIO)
}

export interface OccurrencePartOrderDeliveryDate {
  id?: string;
  expected?: Date; // Data da Previsão da Peça (ABERTO, OBRIGATÓRIO)
  delivered?: Date; // Data de entrega da peça (ABERTO, OBRIGATÓRIO)
}

export interface Occurrence {
  id: string; // Service unique identifier

  // Vehicle Information
  vehicleId?: string; // ID do veículo (Aberto - OBRIGATÓRIO)
  vehicleChassis: string; // Chassi (Aberto - OBRIGATÓRIO)
  vehicleModel?: string; // Modelo Veículo (Automático)
  vehicleLicensePlate: string; // Placa (Automático)
  vehicleType?: string; // Tipo de veículo (Automático)
  vehicleName?: string; // Nome do Veículo (Automático)
  vehicleYear?: number; // Ano (AUTOMÁTICO, SE NÃO TIVER NÃO PRECISA PREENCHER)
  vehicleSaleDate?: Date; // Data de Venda (AUTOMÁTICO, SE NÃO TIVER NÃO PRECISA PREENCHER)
  vehicleOdometer?: number; // Odômetro (AUTOMÁTICO, SE NÃO TIVER PREENCHER OBRIGATORIAMENTE)
  vehicleHourmeter?: number; // Horímetro (AUTOMÁTICO, SE NÃO TIVER PREENCHER OBRIGATORIAMENTE)
  vehiclePayloadType?: string; // Carga (LISTA PARA SELEÇÃO, OBRIGATÓRIO)
  vehicleMaximumPayload?: string; // Peso da carga (ABERTO, OBRIGATÓRIO)
  vehicleCriticalPayload?: boolean; // Carga Critica (S/N - OBRIGATÓRIO)
  vehicleStopped?: boolean; // Unidade Parada (SIM/NÃO) - OBRIGATÓRIO

  // Box Schedule
  serviceBaySchedule?: ServiceBaySchedule;

  // Driver Information
  driverName?: string; // Nome do motorista (ABERTO, OBRIGATÓRIO)
  driverLicenseNumber?: string; // CNH do motorista (ABERTO, OPCIONAL)
  driverPhone?: string; // Telefone (ABERTO, OPCIONAL)
  driverCheckInDriver?: string; // Localização Motorista (ABERTO, OBRIGATÓRIO)
  manualDriverLocation?: string; // Novo campo: Localização do motorista inserido manualmente (ABERTO, OPCIONAL)

  // Dealership Information
  dealershipName?: string; // Nome da Concessionária (AUTOMÁTICO)
  dealershipDn?: string; // DN (AUTOMÁTICO)
  dealershipUniqueId?: string; // CNPJ (AUTOMÁTICO)
  dealershipLocation?: string; // Local (AUTOMÁTICO)
  dealershipRepresentative?: string; // Representante (Consultor Responsável) - (AUTOMÁTICO)
  dealershipRegional?: string; // Regional (AUTOMÁTICO)
  dealershipPhone?: string; // Número da Célula (AUTOMÁTICO)
  dealershipDemarcatedArea?: string; // Área demarcada (AUTOMÁTICO)

  // Part order information
  partOrderStatus?: string; // Status Peças (Aberto - OBRIGATÓRIO)
  
  partOrderNumber?: string; // Número do pedido (ABERTO, OBRIGATÓRIO)
  partOrderStatusOrder?: string; // Status Pedido (ABERTO, OBRIGATÓRIO)

  // Part order list information
  partOrders?: OccurrencePartOrder[]; // Pedidos de peças
  partOrderParts?: OccurrencePartOrderPart[]; // Peças - LISTA DE PART-NUMBER E QUANTIDADE - (ABERTO, OBRIGATÓRIO)
  partOrderDeliveryDates?: OccurrencePartOrderDeliveryDate[]; // Data de entrega da peça (ABERTO, OBRIGATÓRIO)

  // Service Information
  criticality: number; // Criticidade de atendimento (SELEÇÃO DE LISTA, OBRIGATÓRIO)
  osNumber?: string; // Número da OS (Aberto, OPCIONAL)
  osDtOpenAt?: Date; // Data e Hora de abertura da OS (Aberto, OPCIONAL)
  createdBy?: string; // Atendente Chamevolks Criado por (AUTOMÁTICO) - USUÁRIO LOGADO + PERFIL
  literatureDiagnosis?: string; // Leitura de diagnose (ABERTO, OPCIONAL)
  literatureTroubleshooting?: string; // Literatura para troubleshooting (ABERTO, OPCIONAL)
  country?: string; // País solicitante (LISTA PARA SELEÇÃO, OBRIGATÓRIO)
  occurrenceType?: string; // Tipo de Ocorrência (SOCORRO/GUINCHO) - OBRIGATÓRIO
  tasNumber?: string; // Numero TAS (AUTOMÁTICO, INTEGRAÇÃO DYNAMICS)
  tasStatus?: string; // Status TAS (AUTOMÁTICO, INTEGRAÇÃO DYNAMICS)
  timeOpenProtocol?: string; // Tempo para abertura do protocolo (ABERTO, OPCIONAL)
  source?: string; // Origem (Canal) - LISTA PARA SELEÇÃO, OBRIGATÓRIO
  hasLink?: boolean; // Possui vínculo (S/N. SE SIM, LISTA PARA SELEÇÃO DE OUTRO CHAMADO, OBRIGATÓRIO SE SIM)
  mainOccurrence?: boolean; // Ocorrência principal (S/N - OBRIGATÓRIO SE SIM. SELECIONAR O OUTRO CHAMADO)
  estimateTimeRepair?: string; // Tempo Estimado de Reparo - Total Previsão de Liberação (OBRIGATÓRIO)
  solutionProposed?: string; // Reparo/solução dada (ABERTO, OBRIGATÓRIO)
  mechanicLocation?: string; // Localização Mecânico (ABERTO, OBRIGATÓRIO)
  towTruckLocation?: string; // Localização Guincho (ABERTO, OBRIGATÓRIO)
  checklist?: string; // Validação do Serviço está OK Checklist de Inspeção (OBRIGATÓRIO)
  customer?: string; // Cliente (AUTOMÁTICO, SE NÃO TIVER PREENCHER OBRIGATORIAMENTE)
  renter?: string; // Locatário (ABERTO - OPCIONAL)
  emissionStandard?: string; // Legislação - Euro V/Euro VI/Elétrico (AUTOMÁTICO, SE NÃO TIVER NÃO PRECISA PREENCHER)
  protocolNumber?: string; // Número do protocolo (AUTOMÁTICO, SE NÃO TIVER PREENCHER OBRIGATORIAMENTE)
  scheduleNumber?: string; // UUID do agendamento
  scheduleId?: string; // UUID do agendamento
  modules?: OccurrenceModule[];
  observation?: string; // Observações (ABERTO, OPCIONAL)
  status?: string; // Status (ABERTO, OPCIONAL)

  // Steps
  steps?: OccurrenceStep[];

  occurrenceSteps?: OccurrenceStepApi[];

  // Mechanical Assistance
  dispatches?: OccurrenceDispatch[];
  boxMechanic?: string; // Consultor mecânico para o box
  boxDate?: Date | string; // Data/Hora do agendamento do box
  repairBox?: string;
  createdAt?: Date;
  updatedAt?: Date;

  visualInspection?: string; // Inspeção visual (Anexo, OPCIONAL)

  partnerId?: string; // ID do parceiro (ABERTO, OPCIONAL)

  accountName?: string; // Nome da conta
  finished?: boolean; // Se a ocorrência foi finalizada

  createdByUserProfileId?: string; // ID do perfil único do usuário que criou a ocorrência
  failures?: OccurrenceFailure[];
}

export interface QuantityOccurrenceAnalytics {
  monthly: {
    [key: string]: { yearMonth: string; quantity: number }[];
  };
  daily: {
    [key: string]: { day: string; quantity: number }[];
  };
}

export interface AverageTimeOccurrenceAnalytics {
  [key: string]: {
    name: string;
    average: string;
    averageInMinutes: number;
  }[];
}

export interface BigNumberOccurrence {
  totalOfOccurrence: number;
  totalOfVehicle: number;
  totalInService: string;
  averageInService: string;
}

export interface OccurrenceReview {
  id?: string;
  step: OccurrenceStepEnum;
  rate: number;
  comment?: string;
}

export interface OccurrenceDispatch {
  id?: string;
  occurrenceType?: string;
  payer?: string;
  authorizePayment?: boolean;
  dn?: string;
  route?: string;
  createdAt?: Date;
  status?: string;
  reasonRefusal?: string;
  descriptionRefusal?: string;
  driver?: string;
}

export interface OccurrenceFailure {
  failureType?: string;
  failureMode?: string;
}
