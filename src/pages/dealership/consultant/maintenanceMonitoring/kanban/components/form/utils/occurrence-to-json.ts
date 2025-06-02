import {
  OccurrenceStepEnum,
  OccurrenceStepLabelEnum,
} from "../../../../../../../../enums/occurrenceStep";
import {
  Occurrence,
  OccurrenceModule,
  OccurrencePartOrderPart,
  OccurrenceStep,
} from "../../../../../../../../models/occurrence";

export const mockOccurrenceToJson = (occurrence: Occurrence): any => {
  return {
    id: occurrence.id,
    uuid: occurrence.id,
    criticality: occurrence.criticality,
    osNumber: occurrence.osNumber,
    osDtOpenAt: occurrence.osDtOpenAt,
    createdBy: occurrence.createdBy,
    literatureTroubleshooting: occurrence.literatureTroubleshooting,
    country: occurrence.country,
    occurrenceType: occurrence.occurrenceType,
    tasNumber: occurrence.tasNumber,
    tasStatus: occurrence.tasStatus,
    timeOpenProtocol: occurrence.timeOpenProtocol,
    source: occurrence.source,
    hasLink: occurrence.hasLink,
    mainOccurrence: occurrence.mainOccurrence,
    estimateTimeRepair: occurrence.estimateTimeRepair,
    solutionProposed: occurrence.solutionProposed,
    mechanicLocation: occurrence.mechanicLocation,
    towTruckLocation: occurrence.towTruckLocation,
    checklist: occurrence.checklist,
    customer: occurrence.customer,
    renter: occurrence.renter,
    scheduleUuid: occurrence.scheduleNumber,
    protocolNumber: occurrence.protocolNumber,

    // Pedido de peça (objeto)
    occurrencePartOrder:
      occurrence.partOrderDtOrder ||
      occurrence.partOrderDtEstimate ||
      occurrence.partOrderDtDeliveryEstimate ||
      occurrence.partOrderStatus ||
      occurrence.partOrderNumber ||
      occurrence.partOrderStatusOrder
        ? {
            dtOrder: occurrence.partOrderDtOrder,
            dtEstimate: occurrence.partOrderDtEstimate,
            dtDeliveryEstimate: occurrence.partOrderDtDeliveryEstimate,
            status: occurrence.partOrderStatus,
            partOrderNumber: occurrence.partOrderNumber,
            statusOrder: occurrence.partOrderStatusOrder,
          }
        : undefined,

    // Veículo
    occurrenceVehicle: {
      chassis: occurrence.vehicleChassis,
      model: occurrence.vehicleModel,
      licensePlate: occurrence.vehicleLicensePlate,
      vehicleType: occurrence.vehicleType,
      name: occurrence.vehicleName,
      year: occurrence.vehicleYear,
      odometer: occurrence.vehicleOdometer,
      hourMeter: occurrence.vehicleHourmeter,
      payloadType: occurrence.vehiclePayloadType,
      maximumPayload: occurrence.vehicleMaximumPayload,
      criticalPayload: occurrence.vehicleCriticalPayload,
      stopped: occurrence.vehicleStopped,
    },

    // Motorista
    occurrenceDriver: {
      name: occurrence.driverName,
      driverLicenseNumber: occurrence.driverLicenseNumber,
      phone: occurrence.driverPhone,
    },

    // Concessionária
    occurrenceDealership: {
      dn: occurrence.dealershipDn,
      name: occurrence.dealershipName,
      cellNumber: occurrence.dealershipPhone,
      area: occurrence.dealershipDemarcatedArea,
    },

    // Peças (array)
    occurrenceParts: occurrence.partOrderParts?.map(
      (part: OccurrencePartOrderPart) => ({
        partNumber: part.partNumber,
        quantity: part.quantity,
      })
    ),

    // Módulos (array)
    occurrenceModules: occurrence.modules?.map((module: OccurrenceModule) => ({
      id: module.id,
      name: module.name,
      spn: module.spn,
      fmi: module.fmi,
    })),

    // Etapas (array)
    occurrenceStep: occurrence.steps?.map((step: OccurrenceStep) => ({
      idOccurrence: step.id,
      uuid: step.id,
      name: OccurrenceStepLabelEnum[
        step.step as keyof typeof OccurrenceStepLabelEnum
      ],
      step: step.step,
      dtStart: step.dtStart,
      dtEnd: step.dtEnd,
      observation: step.observation,
      report: step.report,
      estimatedTime: step.estimatedTime,
    })),
  };
};

export const occurrenceToJson = (occurrence: Occurrence): any => {
  return {
    vehicle: {
      assetId: occurrence.vehicleId,
      chassis: occurrence.vehicleChassis,
      model: occurrence.vehicleModel,
      licensePlate: occurrence.vehicleLicensePlate,
      vehicleType: occurrence.vehicleType,
      name: occurrence.vehicleName ?? "-",
      vehicleYear: occurrence.vehicleYear,
      orderDate: occurrence.osDtOpenAt?.toISOString(),
      odometer: occurrence.vehicleOdometer,
      hourMeter: occurrence.vehicleHourmeter,
      emissionStandard: occurrence.emissionStandard,
      payloadType: occurrence.vehiclePayloadType,
      maximumPayload: occurrence.vehicleMaximumPayload,
      criticalPayload: occurrence.vehicleCriticalPayload,
      stopped: occurrence.vehicleStopped,
    },
    driver: {
      name: occurrence.driverName,
      driverLicenseNumber: occurrence.driverLicenseNumber,
      phone: occurrence.driverPhone,
      checkInDriver: occurrence.driverCheckInDriver,
    },
    dealership: {
      dn: occurrence.dealershipDn,
      name: occurrence.dealershipName,
      regional: occurrence.dealershipDemarcatedArea,
      cnpj: occurrence.dealershipUniqueId,
      local: occurrence.dealershipLocation,
      representative: occurrence.dealershipRepresentative,
      cellNumber: occurrence.dealershipPhone,
      area: occurrence.dealershipDemarcatedArea,
    },
    observation: "-",
    criticality: occurrence.criticality ?? 1,
    osNumber: occurrence.osNumber,
    osDtOpenAt: occurrence.osDtOpenAt,
    renter: occurrence.renter,
    literatureTroubleshooting: occurrence.literatureTroubleshooting,
    country: occurrence.country,
    occurrenceType: occurrence.occurrenceType ?? "P",
    tasNumber: occurrence.tasNumber,
    tasStatus: occurrence.tasStatus,
    timeOpenProtocol: occurrence.timeOpenProtocol,
    source: occurrence.source,
    hasLink: occurrence.hasLink,
    mainOccurrence: occurrence.mainOccurrence,
    estimateTimeRepair: occurrence.estimateTimeRepair,
    solutionProposed: occurrence.solutionProposed,
    mechanicLocation: occurrence.mechanicLocation,
    towTruckLocation: occurrence.towTruckLocation,
    checklist: occurrence.checklist,
    customer: occurrence.customer,
    dtcs: occurrence.modules?.map((module: OccurrenceModule) => ({
      name: module.name,
      spn: module.spn,
      fmi: module.fmi,
    })),
    occurrenceStep: {
      observation:
        occurrence.steps?.find((step) => step.step === OccurrenceStepEnum.CALL)
          ?.observation ?? "",
      report:
        occurrence.steps?.find((step) => step.step === OccurrenceStepEnum.CALL)
          ?.report ?? "",
      estimatedTime:
        occurrence.steps?.find((step) => step.step === OccurrenceStepEnum.CALL)
          ?.estimatedTime ?? 0,
    },
    partsOrder: {
      dtOrder: occurrence.partOrderDtOrder,
      dtEstimate: occurrence.partOrderDtEstimate,
      dtDeliveryEstimate: occurrence.partOrderDtDeliveryEstimate,
      status: occurrence.partOrderStatus,
      orderNumber: occurrence.partOrderNumber,
      statusOrder: occurrence.partOrderStatusOrder,
      occurrenceParts: occurrence.partOrderParts?.map(
        (part: OccurrencePartOrderPart) => ({
          partNumber: part.partNumber,
          quantity: part.quantity,
        })
      ),
    },
    createdBy: occurrence.createdBy,
  };
};

export const createOccurrenceJson = (occurrence: Occurrence): any => {
  return {
    vehicle: {
      chassis: occurrence.vehicleChassis,
      model: occurrence.vehicleModel,
      licencePlace: occurrence.vehicleLicensePlate,
      vehicleType: occurrence.vehicleType,
      vehicleName: occurrence.vehicleName,
      vehicleYear: occurrence.vehicleYear,
      orderDate: occurrence.osDtOpenAt?.toISOString(),
      odometer: occurrence.vehicleOdometer,
      hourMeter: occurrence.vehicleHourmeter,
      customer: occurrence.customer,
      renter: occurrence.renter,
      legislation: occurrence.emissionStandard,
    },
    driver: {
      name: occurrence.driverName,
      driverLicenseNumber: occurrence.driverLicenseNumber,
      phone: occurrence.driverPhone,
    },
    dealership: {
      dn: occurrence.dealershipDn,
      name: occurrence.dealershipName,
      regional: occurrence.dealershipDemarcatedArea,
      cnpj: occurrence.dealershipUniqueId,
      local: occurrence.dealershipLocation,
      representative: occurrence.dealershipRepresentative,
      cellNumber: occurrence.dealershipPhone,
      area: occurrence.dealershipDemarcatedArea,
    },
    observation:
      occurrence.steps?.find((step) => step.step === OccurrenceStepEnum.CALL)
        ?.observation ?? "",
    criticality: occurrence.criticality ?? 1,
    createdBy: occurrence.createdBy,
    startDate: occurrence.steps
      ?.find((step) => step.step === OccurrenceStepEnum.CALL)
      ?.dtStart?.toISOString(),
    estimatedTime:
      occurrence.steps?.find((step) => step.step === OccurrenceStepEnum.CALL)
        ?.estimatedTime ?? 0,
    dtcs: occurrence.modules?.map((module: OccurrenceModule) => ({
      module: module.name,
      spn: module.spn,
      fmi: module.fmi,
    })),
    report:
      occurrence.steps?.find((step) => step.step === OccurrenceStepEnum.CALL)
        ?.report ?? "",
    stopped: occurrence.vehicleStopped,
    occurrenceType: occurrence.occurrenceType ?? "P",
    timeOpenProtocol: occurrence.timeOpenProtocol,
    requestingCountry: occurrence.country,
    hasLink: occurrence.hasLink,
    mainOccurrence: occurrence.mainOccurrence,
    origin: occurrence.source,
    payloadType: "REFRIGERATED_MEDICINES", //occurrence.vehiclePayloadType,
    loadWeight: occurrence.vehicleMaximumPayload,
    criticalLoad: occurrence.vehicleCriticalPayload,
  };
};
