import { MechanicalService, MechanicalServiceStep, MechanicalServiceCheck } from "../models/mechanicalService";
import { MechanicalAssistanceActivationDto } from "./mechanicalAssistanceDto";
import { formatMilisecondsInDaysHoursMinutes } from "../utils/dateUtils";
import { MechanicalServiceStepEnum } from "../enums/mechanicalServiceStep";

export const MechanicalServiceStepCheckHistoryDto = (data: any): MechanicalServiceCheck => {
  return {
    checkInAt: data.checkInAt,
    checkOutAt: data.checkOutAt,
    observations: data.observations,
    report: data.report,
    estimatedCompletionTime: data.estimatedCompletionTime,
  };
}

export const MechanicalServiceStepDto = (data: any): MechanicalServiceStep => {
  const completionTime = data.checkOutAt ? data.checkOutAt.getTime() - data.checkInAt.getTime() : undefined;

  return {
    step: data.step,
    checkInAt: data.checkInAt,
    checkOutAt: data.checkOutAt,
    checkHistory: data.checkHistory.map(MechanicalServiceStepCheckHistoryDto),
    observations: data.observations,
    report: data.report,
    completionTime: completionTime?.toString(),
    estimatedCompletionTime: data.estimatedCompletionTime,
  };
};

export const MechanicalServiceDto = (data: any): MechanicalService => {
  return {
    id: data.id,
    chassis: data.chassis,
    vehicleModel: data.vehicleModel,
    licensePlate: data.licensePlate,
    vehicleType: data.vehicleType,
    vehicleName: data.vehicleName,
    year: data.year,
    saleDate: data.saleDate,
    odometer: data.odometer,
    hourmeter: data.hourmeter,
    customer: data.customer,
    driverName: data.driverName,
    dealershipName: data.dealershipName,
    dealershipDn: data.dealershipDn,
    dealershipUniqueId: data.dealershipUniqueId,
    dealershipLocation: data.dealershipLocation,
    dealershipRepresentative: data.dealershipRepresentative,
    dealershipRegional: data.dealershipRegional,
    dealershipPhone: data.dealershipPhone,
    dealershipDemarcatedArea: data.dealershipDemarcatedArea,
    observations: data.observations,
    createdBy: data.createdBy,
    serviceCriticality: data.serviceCriticality,
    driverLocation: data.driverLocation,
    mechanicLocation: data.mechanicLocation,
    towTruckLocation: data.towTruckLocation,
    estimatedRepairTime: data.estimatedRepairTime,
    report: data.report,
    visualInspection: data.visualInspection,
    partsStatus: data.partsStatus,
    serviceValidationChecklist: data.serviceValidationChecklist,
    isUnitStopped: data.isUnitStopped,
    occurrenceType: data.occurrenceType,
    country: data.country,
    hasRelatedCall: data.hasRelatedCall,
    origin: data.origin,
    isMainOccurrence: data.isMainOccurrence,
    repairSolution: data.repairSolution,
    load: data.load,
    loadWeight: data.loadWeight,
    isCriticalLoad: data.isCriticalLoad,
    serviceOrderNumber: data.serviceOrderNumber,
    serviceOrderOpenDateTime: data.serviceOrderOpenDateTime,
    dtcModules: data.dtcModules,
    parts: data.partsList,
    orderNumber: data.orderNumber,
    orderStatus: data.orderStatus,
    steps: data.steps?.map(MechanicalServiceStepDto),
    activation: data.activation ? MechanicalAssistanceActivationDto(data.activation) : undefined,
    lessee: data.lessee,
    legislation: data.legislation,
    protocolOpenTime: data.protocolOpenTime,
    tasNumber: data.tasNumber,
    tasStatus: data.tasStatus,
    secondDiagnosisReport: data.secondDiagnosisReport,
    thirdDiagnosisReport: data.thirdDiagnosisReport,
    fourthDiagnosisReport: data.fourthDiagnosisReport,
    secondTroubleshootingReport: data.secondTroubleshootingReport,
    thirdTroubleshootingReport: data.thirdTroubleshootingReport,
    fourthTroubleshootingReport: data.fourthTroubleshootingReport,
    partsOrderDate: data.partsOrderDate,
    partsEstimatedDate: data.partsEstimatedDate,
    partsDeliveryDate: data.partsDeliveryDate,
    driverLicense: data.driverLicense,
    driverPhone: data.driverPhone,
    scheduleNumber: data.agendamentoUuid,
    occurrenceNumber: data.ocorrenciaUuid,
    estimatedCompletionTime: data.steps?.reduce((acc: number, curr: any) => {
      return acc + (curr.estimatedCompletionTime ? parseInt(curr.estimatedCompletionTime) : 0);
    }, 0),
    completionTime: formatMilisecondsInDaysHoursMinutes(data.steps?.reduce((acc: number, curr: any) => {
      // Skip if the last history entry has no checkout (step in progress)
      if (!curr.checkHistory[curr.checkHistory.length - 1]?.checkOutAt) {
        return acc;
      }

      // Sum up time differences for all history entries
      const stepTotalTime = curr.checkHistory.reduce((historyAcc: number, historyEntry: any) => {
        if (!historyEntry.checkOutAt) return historyAcc;
        return historyAcc + (historyEntry.checkOutAt.getTime() - historyEntry.checkInAt.getTime());
      }, 0);
      return acc + stepTotalTime;
    }, 0)),
  };
};

// TEMPORARIA
export const MechanicalServiceDtoTemp = (data: any): MechanicalService => {
  return {
    // ASSISTENCIA
    id: data.id?.toString(),
    serviceCriticality: data.criticidade,
    serviceOrderNumber: data.numeroDaOs,
    serviceOrderOpenDateTime: data.dataHoraAberturaOs ? new Date(data.dataHoraAberturaOs) : undefined,
    createdBy: data.criadoPor,
    country: data.paisSolicitante,
    occurrenceType: data.tipoOcorrencia,
    tasNumber: data.numeroTas,
    tasStatus: data.statusTas,
    protocolOpenTime: data.tempoAberturaProtocolo,
    origin: data.origem,
    hasRelatedCall: data.possuiVinculo,
    isMainOccurrence: data.ocorrenciaPrincipal,
    estimatedRepairTime: data.tempoEstimadoReparo,
    repairSolution: data.solucaoDada,
    mechanicLocation: data.localizacaoMecanico,
    towTruckLocation: data.localizacaoGuincho,
    serviceValidationChecklist: data.validacaoServico,
    customer: data.cliente,
    lessee: data.locatario,
    scheduleNumber: data.agendamentoUuid,
    occurrenceNumber: data.ocorrenciaUuid,

    // ASSISTENCIA_VEICULO
    chassis: data.assistenciaVeiculo?.chassi,
    vehicleModel: data.assistenciaVeiculo?.modelo,
    licensePlate: data.assistenciaVeiculo?.placa,
    vehicleType: data.assistenciaVeiculo?.tipo,
    vehicleName: data.assistenciaVeiculo?.nome,
    year: data.assistenciaVeiculo?.ano,
    odometer: data.assistenciaVeiculo?.odometro,
    hourmeter: data.assistenciaVeiculo?.horimetro,
    load: data.assistenciaVeiculo?.carga,
    loadWeight: data.assistenciaVeiculo?.pesoCarga,
    isCriticalLoad: data.assistenciaVeiculo?.cargaCritica,
    isUnitStopped: data.assistenciaVeiculo?.unidadeParada,

    // ASSISTENCIA_MOTORISTA
    driverName: data.assistenciaMotorista?.nome,
    driverLicense: data.assistenciaMotorista?.cnh,
    driverPhone: data.assistenciaMotorista?.telefone,

    // ASSISTENCIA_CONCESSIONARIA
    dealershipDn: data.assistenciaConcessionaria?.dn,
    dealershipName: data.assistenciaConcessionaria?.nome,
    dealershipPhone: data.assistenciaConcessionaria?.numeroCelula,
    dealershipDemarcatedArea: data.assistenciaConcessionaria?.areaDemarcada,

    // ASSISTENCIA_PECAS
    parts: data.assistenciaPecas?.map((part: any) => ({
      partNumber: part.partNumber,
      quantity: part.quantidade,
    })),

    // ASSISTENCIA_MODULOS
    dtcModules: data.assistenciaModulos?.map((module: any) => ({
      module: module.nome,
      spn: module.spn,
      fmi: module.fmi,
    })),

    // ETAPAS
    steps: Object.values(MechanicalServiceStepEnum).map((step: MechanicalServiceStepEnum) => {
      const mechanicalServiceStep = data.etapas
        .sort((a: any, b: any) => a.latest - b.latest)
        .findLast((etapa: any) => etapa.label === step);

      const completionTime = mechanicalServiceStep.dtFim ? mechanicalServiceStep.dtFim.getTime() - mechanicalServiceStep.dtInicio.getTime() : undefined;

      return {
        id: mechanicalServiceStep.id,
        step: step,
        name: step,
        checkInAt: mechanicalServiceStep.dtInicio ? new Date(mechanicalServiceStep.dtInicio) : undefined,
        checkOutAt: mechanicalServiceStep.dtFim ? new Date(mechanicalServiceStep.dtFim) : undefined,
        completionTime: completionTime ? completionTime.toString() : undefined,
        observations: mechanicalServiceStep.observacoes,
        report: mechanicalServiceStep.relato,
        estimatedCompletionTime: mechanicalServiceStep.tempoEstimadoConclusao,
      }
    }),

    // ACIONAMENTO
    activation: data.acionamento ? {
      expectedStartDate: data.acionamento.dtInicio ? new Date(data.acionamento.dtInicio) : undefined,
      expectedEndDate: data.acionamento.dtFim ? new Date(data.acionamento.dtFim) : undefined,
      dealership: {
        id: data.assistenciaConcessionaria?.id,
        name: data.assistenciaConcessionaria?.nome,
        address: data.assistenciaConcessionaria?.endereco,
      },
      vehicleLocation: {
        street: data.assistenciaVeiculo?.endereco,
        neighbourhood: data.assistenciaVeiculo?.bairro,
        city: data.assistenciaVeiculo?.cidade,
        state: data.assistenciaVeiculo?.uf,
        latitude: data.assistenciaVeiculo?.latitude,
        longitude: data.assistenciaVeiculo?.longitude,
      },
      status: data.acionamento.status,
    } : undefined,
  };
}