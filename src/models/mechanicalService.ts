import { MechanicalServiceStepEnum } from "../enums/mechanicalServiceStep";
import { MechanicalAssistanceActivation } from "./mechanicalAssistance";
export interface MechanicalServiceCheck {
  id?: string;
  checkInAt: Date;
  checkOutAt?: Date | null;
  observations?: string; // Observações (ABERTO, OPCIONAL)
  report?: string; // Relato - exibir o relato de todas as etapas
  estimatedCompletionTime?: string; // Tempo Estimado para conclusão da Etapa (ABERTO, OPCIONAL)
}

export interface MechanicalServiceStep {
  id?: string;
  step: MechanicalServiceStepEnum;
  name?: string;
  checkInAt?: Date;
  checkOutAt?: Date | null;
  checkHistory?: MechanicalServiceCheck[];
  observations?: string; // Observações (ABERTO, OPCIONAL)
  report?: string; // Relato - exibir o relato de todas as etapas
  completionTime?: string; // Tempo de conclusão da Etapa (ABERTO, OPCIONAL)
  estimatedCompletionTime?: string; // Tempo Estimado para conclusão da Etapa (ABERTO, OPCIONAL)
}

export interface MechanicalServiceDTCModule {
  id?: string;
  module: string; // Módulo/SPN/FMI (Tabela) - Digitável ou importar do RIO
  spn: string; // Módulo/SPN/FMI (Tabela) - Digitável ou importar do RIO
  fmi: string; // Módulo/SPN/FMI (Tabela) - Digitável ou importar do RIO
}

export interface MechanicalServiceParts {
  id?: string;
  partNumber: string; // Peças - LISTA DE PART-NUMBER E QUANTIDADE - (ABERTO, OBRIGATÓRIO)
  quantity: string; // Quantidade (ABERTO, OBRIGATÓRIO)
}

export interface MechanicalService {
  id: string; // Service unique identifier
  
  // Vehicle Information
  chassis: string; // Chassi (Aberto - OBRIGATÓRIO)
  vehicleModel?: string; // Modelo Veículo (Automático)
  licensePlate: string; // Placa (Automático)
  vehicleType?: string; // Tipo de veículo (Automático)
  vehicleName?: string; // Nome do Veículo (Automático)
  year?: number; // Ano (AUTOMÁTICO, SE NÃO TIVER NÃO PRECISA PREENCHER)
  saleDate?: Date; // Data de Venda (AUTOMÁTICO, SE NÃO TIVER NÃO PRECISA PREENCHER)
  odometer?: number; // Odômetro (AUTOMÁTICO, SE NÃO TIVER PREENCHER OBRIGATORIAMENTE)
  hourmeter?: number; // Horímetro (AUTOMÁTICO, SE NÃO TIVER PREENCHER OBRIGATORIAMENTE)
  customer?: string; // Cliente (AUTOMÁTICO, SE NÃO TIVER PREENCHER OBRIGATORIAMENTE)
  lessee?: string; // Locatário (ABERTO - OPCIONAL)
  legislation?: string; // Legislação - Euro V/Euro VI/Elétrico (AUTOMÁTICO, SE NÃO TIVER NÃO PRECISA PREENCHER)

  // Driver Information
  driverName: string; // Nome do motorista (ABERTO, OBRIGATÓRIO)
  driverLicense?: string; // CNH do motorista (ABERTO, OPCIONAL)
  driverPhone?: string; // Telefone (ABERTO, OPCIONAL)

  // Dealership Information
  dealershipName?: string; // Nome da Concessionária (AUTOMÁTICO)
  dealershipDn?: string; // DN (AUTOMÁTICO)
  dealershipUniqueId?: string; // CNPJ (AUTOMÁTICO)
  dealershipLocation?: string; // Local (AUTOMÁTICO)
  dealershipRepresentative?: string; // Representante (Consultor Responsável) - (AUTOMÁTICO)
  dealershipRegional?: string; // Regional (AUTOMÁTICO)
  dealershipPhone?: string; // Número da Célula (AUTOMÁTICO)
  dealershipDemarcatedArea?: string; // Área demarcada (AUTOMÁTICO)

  // Service Information
  observations?: string; // Observações (ABERTO, OPCIONAL)
  createdBy?: string; // Atendente Chamevolks Criado por (AUTOMÁTICO) - USUÁRIO LOGADO + PERFIL
  serviceCriticality: string; // Criticidade de atendimento (SELEÇÃO DE LISTA, OBRIGATÓRIO)
  driverLocation?: string; // Localização Motorista (ABERTO, OBRIGATÓRIO)
  mechanicLocation?: string; // Localização Mecânico (ABERTO, OBRIGATÓRIO)
  towTruckLocation?: string; // Localização Guincho (ABERTO, OBRIGATÓRIO)
  serviceOrderNumber?: string; // Número da OS (Aberto, OPCIONAL)
  serviceOrderOpenDateTime?: Date; // Data e Hora de abertura da OS (Aberto, OPCIONAL)
  dtcModules: MechanicalServiceDTCModule[];
  estimatedRepairTime?: string; // Tempo Estimado de Reparo - Total Previsão de Liberação (OBRIGATÓRIO)
  report?: string; // Relato - exibir o relato de todas as etapas
  visualInspection?: string; // Inspeção visual (Anexo, OPCIONAL)
  partsStatus?: string; // Status Peças (Aberto - OBRIGATÓRIO)
  serviceValidationChecklist?: string; // Validação do Serviço está OK Checklist de Inspeção (OBRIGATÓRIO)
  isUnitStopped?: boolean; // Unidade Parada (SIM/NÃO) - OBRIGATÓRIO
  orderNumber?: string; // Número do pedido (ABERTO, OBRIGATÓRIO)
  parts?: MechanicalServiceParts[]; // Peças - LISTA DE PART-NUMBER E QUANTIDADE - (ABERTO, OBRIGATÓRIO)
  orderStatus?: string; // Status Pedido (ABERTO, OBRIGATÓRIO)
  partsOrderDate?: Date; // Data do Pedido da Peça (ABERTO, OBRIGATÓRIO)
  partsEstimatedDate?: Date; // Data da Previsão da Peça (ABERTO, OBRIGATÓRIO)
  partsDeliveryDate?: Date; // Data de entrega da peça (ABERTO, OBRIGATÓRIO)
  occurrenceType?: string; // Tipo de Ocorrência (SOCORRO/GUINCHO) - OBRIGATÓRIO
  protocolOpenTime?: string; // Tempo para abertura do protocolo (ABERTO, OPCIONAL)
  tasNumber?: string; // Numero TAS (AUTOMÁTICO, INTEGRAÇÃO DYNAMICS)
  tasStatus?: string; // Status TAS (AUTOMÁTICO, INTEGRAÇÃO DYNAMICS)
  country?: string; // País solicitante (LISTA PARA SELEÇÃO, OBRIGATÓRIO)
  hasRelatedCall?: boolean; // Possui vínculo (S/N. SE SIM, LISTA PARA SELEÇÃO DE OUTRO CHAMADO, OBRIGATÓRIO SE SIM)
  origin?: string; // Origem (Canal) - LISTA PARA SELEÇÃO, OBRIGATÓRIO
  isMainOccurrence?: boolean; // Ocorrência principal (S/N - OBRIGATÓRIO SE SIM. SELECIONAR O OUTRO CHAMADO)
  repairSolution?: string; // Reparo/solução dada (ABERTO, OBRIGATÓRIO)
  load?: string; // Carga (LISTA PARA SELEÇÃO, OBRIGATÓRIO)
  loadWeight?: string; // Peso da carga (ABERTO, OBRIGATÓRIO)
  isCriticalLoad?: boolean; // Carga Critica (S/N - OBRIGATÓRIO)
  secondDiagnosisReport?: string; // Leitura de diagnose (ABERTO, OPCIONAL)
  thirdDiagnosisReport?: string; // Leitura de diagnose (ABERTO, OPCIONAL)
  fourthDiagnosisReport?: string; // Leitura de diagnose (ABERTO, OPCIONAL)
  secondTroubleshootingReport?: string; // Literatura para troubleshooting (ABERTO, OPCIONAL)
  thirdTroubleshootingReport?: string; // Literatura para troubleshooting (ABERTO, OPCIONAL)
  fourthTroubleshootingReport?: string; // Literatura para troubleshooting (ABERTO, OPCIONAL)
  estimatedCompletionTime?: string; // Tempo Estimado de conclusão (ABERTO, OPCIONAL)
  completionTime?: string; // Tempo de conclusão (ABERTO, OPCIONAL)
  scheduleNumber?: string; // UUID do agendamento
  occurrenceNumber?: string; // UUID da ocorrência

  // Service Steps
  steps?: MechanicalServiceStep[];

  // Mechanical Assistance
  activation?: MechanicalAssistanceActivation;
} 