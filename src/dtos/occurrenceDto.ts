import { OccurrenceStepEnum } from "../enums/occurrenceStep";
import { Occurrence, OccurrenceStep } from "../models/occurrence";

export const OccurrenceStepDto = (data: any): OccurrenceStep => ({
  id: data.uuid,
  name: data.name,
  step: data.step,
  report: data.report,
  observation: data.observation,
  dtStart: data.dtStart ? new Date(data.dtStart) : undefined,
  dtEnd: data.dtEnd ? new Date(data.dtEnd) : undefined,
  estimatedTime: data.estimatedTime,
  latest: data.latest ?? 0,
});

export const SummaryOccurrenceStepDto = (data: any): OccurrenceStep => ({
  id: data.uuid ?? '',
  name: data.stepDescription,
  step: data.stepName as OccurrenceStepEnum,
  dtStart: data.startDate ? new Date(data.startDate) : undefined,
  dtEnd: data.endDate ? new Date(data.endDate) : undefined,
  estimatedTime: data.estimatedTime,
  latest: data.latest ?? 0,
});

export const OccurrenceDto = (data: any): Occurrence => ({
  id: data.uuid,
  criticality: data.criticality,
  osNumber: data.osNumber,
  osDtOpenAt: data.osDtOpenAt ? new Date(data.osDtOpenAt) : undefined,
  createdBy: data.createdBy,
  literatureDiagnosis: data.literatureDiagnosis,
  literatureTroubleshooting: data.literatureTroubleshooting,
  country: data.country,
  occurrenceType: data.occurrenceType,
  tasNumber: data.tasNumber,
  tasStatus: data.tasStatus,
  timeOpenProtocol: data.timeOpenProtocol,
  source: data.source,
  hasLink: data.hasLink,
  mainOccurrence: data.mainOccurrence,
  estimateTimeRepair: data.estimateTimeRepair,
  solutionProposed: data.solutionProposed,
  mechanicLocation: data.mechanicLocation,
  towTruckLocation: data.towTruckLocation,
  checklist: data.checklist,
  customer: data.customer,
  renter: data.renter,
  scheduleNumber: data.scheduleUuid,
  protocolNumber: data.protocolNumber,

  // Campos de pedido de peça
  partOrderDtOrder: data.occurrencePartOrder?.dtOrder ? new Date(data.occurrencePartOrder.dtOrder) : undefined,
  partOrderDtEstimate: data.occurrencePartOrder?.dtEstimate ? new Date(data.occurrencePartOrder.dtEstimate) : undefined,
  partOrderDtDeliveryEstimate: data.occurrencePartOrder?.dtDeliveryEstimate ? new Date(data.occurrencePartOrder.dtDeliveryEstimate) : undefined,
  partOrderStatus: data.occurrencePartOrder?.status,
  partOrderNumber: data.occurrencePartOrder?.orderNumber,
  partOrderStatusOrder: data.occurrencePartOrder?.statusOrder,

  // Veículo
  vehicleId: data.occurrenceVehicle?.assetId,
  vehicleChassis: data.occurrenceVehicle?.chassis,
  vehicleModel: data.occurrenceVehicle?.model,
  vehicleLicensePlate: data.occurrenceVehicle?.licensePlate,
  vehicleType: data.occurrenceVehicle?.vehicleType,
  vehicleName: data.occurrenceVehicle?.name,
  vehicleYear: data.occurrenceVehicle?.year,
  vehicleOdometer: data.occurrenceVehicle?.odometer,
  vehicleHourmeter: data.occurrenceVehicle?.hourMeter,
  vehiclePayloadType: data.occurrenceVehicle?.payloadType,
  vehicleMaximumPayload: data.occurrenceVehicle?.maximumPayload,
  vehicleCriticalPayload: data.occurrenceVehicle?.criticalPayload,
  vehicleStopped: data.occurrenceVehicle?.stopped,

  // Motorista
  driverName: data.occurrenceDriver?.name,
  driverLicenseNumber: data.occurrenceDriver?.driverLicenseNumber,
  driverPhone: data.occurrenceDriver?.phone,
  driverCheckInDriver: data.occurrenceDriver?.checkInDriver,

  // Concessionária
  dealershipDn: data.occurrenceDealership?.dn,
  dealershipName: data.occurrenceDealership?.name,
  dealershipPhone: data.occurrenceDealership?.cellNumber,
  dealershipDemarcatedArea: data.occurrenceDealership?.area,

  // Módulos
  modules: data.occurrenceModules?.map((module: any) => ({
    id: module.id,
    name: module.name,
    spn: module.spn,
    fmi: module.fmi,
  })),

  // Etapas
  steps: data.occurrenceStep?.map(OccurrenceStepDto),

  // Peças do pedido
  partOrderParts: data.occurrenceParts?.map((part: any) => ({
    partNumber: part.partNumber,
    quantity: part.quantity,
  })),

  createdAt: data.createdAt ? new Date(data.createdAt) : undefined,
  updatedAt: data.updatedAt ? new Date(data.updatedAt) : undefined,
});

export const SummaryOccurrenceDto = (data: any): Occurrence => ({
  id: data.uuid,
  vehicleChassis: data.chassis,
  vehicleModel: data.model,
  vehicleLicensePlate: data.licensePlate,
  vehicleOdometer: data.odometer,
  vehicleHourmeter: data.hourMeter,
  criticality: data.criticality,
  steps: Object.values(data.steps ?? {}).map(SummaryOccurrenceStepDto),
});