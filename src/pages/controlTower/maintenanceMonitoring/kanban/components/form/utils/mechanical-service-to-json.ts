import { MechanicalService, MechanicalServiceDTCModule, MechanicalServiceParts, MechanicalServiceStep } from "../../../../../../../models/mechanicalService";


export const mechanicalServiceToJson = (service: MechanicalService): any => {
  return {
    // ASSISTENCIA
    id: service.id,
    criticidade: service.serviceCriticality,
    numeroDaOs: service.serviceOrderNumber,
    dataHoraAberturaOs: service.serviceOrderOpenDateTime,
    criadoPor: service.createdBy,
    paisSolicitante: service.country,
    tipoOcorrencia: service.occurrenceType,
    numeroTas: service.tasNumber,
    statusTas: service.tasStatus,
    tempoAberturaProtocolo: service.protocolOpenTime,
    origem: service.origin,
    possuiVinculo: service.hasRelatedCall,
    ocorrenciaPrincipal: service.isMainOccurrence,
    tempoEstimadoReparo: service.estimatedRepairTime,
    solucaoDada: service.repairSolution,
    localizacaoMecanico: service.mechanicLocation,
    localizacaoGuincho: service.towTruckLocation,
    validacaoServico: service.serviceValidationChecklist,
    cliente: service.customer,
    locatario: service.lessee,
    agendamentoUuid: service.scheduleNumber,
    ocorrenciaUuid: service.occurrenceNumber,

    // ASSISTENCIA_VEICULO
    assistenciaVeiculo: {
      chassi: service.chassis,
      modelo: service.vehicleModel,
      placa: service.licensePlate,
      tipo: service.vehicleType,
      nome: service.vehicleName,
      ano: service.year,
      odometro: service.odometer,
      horimetro: service.hourmeter,
      carga: service.load,
      pesoCarga: service.loadWeight,
      cargaCritica: service.isCriticalLoad,
      unidadeParada: service.isUnitStopped,
    },

    // ASSISTENCIA_MOTORISTA
    assistenciaMotorista: {
      nome: service.driverName,
      cnh: service.driverLicense,
      telefone: service.driverPhone,
    },

    // ASSISTENCIA_CONCESSIONARIA
    assistenciaConcessionaria: {
      dn: service.dealershipDn,
      nome: service.dealershipName,
      numeroCelula: service.dealershipPhone,
      areaDemarcada: service.dealershipDemarcatedArea,
    },

    // ASSISTENCIA_PECAS
    assistenciaPecas: service.parts?.map((part: MechanicalServiceParts) => ({
      partNumber: part.partNumber,
      quantidade: part.quantity,
    })),

    // ASSISTENCIA_MODULOS
    assistenciaModulos: service.dtcModules?.map((module: MechanicalServiceDTCModule) => ({
      nome: module.module,
      spn: module.spn,
      fmi: module.fmi,
    })),

    // ETAPAS
    etapas: service.steps?.map((step: MechanicalServiceStep) => ({
      id: step.id,
      label: step.step,
      dtInicio: step.checkInAt,
      dtFim: step.checkOutAt,
      observacoes: step.observations,
      relato: step.report,
      tempoEstimadoConclusao: step.estimatedCompletionTime,
    })),

    // ACIONAMENTO
    acionamento: service.activation ? {
      dtInicio: service.activation.expectedStartDate,
      dtFim: service.activation.expectedEndDate,
      status: service.activation.status,
    } : undefined,
  };
};
