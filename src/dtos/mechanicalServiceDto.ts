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
    // OCCURRENCE
    id: data.id?.toString(),
    serviceCriticality: data.criticality,
    serviceOrderNumber: data.osNumber,
    serviceOrderOpenDateTime: data.os_dt_open_at ? new Date(data.os_dt_open_at) : undefined,
    createdBy: data.created_by,
    country: data.country,
    occurrenceType: data.occurrence_type,
    tasNumber: data.tas_number,
    tasStatus: data.tas_status,
    protocolOpenTime: data.time_open_protocol,
    origin: data.origin,
    hasRelatedCall: data.has_link,
    isMainOccurrence: data.main_occurrence,
    estimatedRepairTime: data.estimate_time_repair,
    repairSolution: data.solution_proposed,
    mechanicLocation: data.mechanic_location,
    towTruckLocation: data.tow_truck_location,
    serviceValidationChecklist: data.checklist,
    customer: data.customer,
    lessee: data.renter,
    scheduleNumber: data.schedule_uuid,
    occurrenceNumber: data.protocol_number,

    // OCCURRENCE_VEHICLE
    chassis: data.occurrence_vehicle?.chassis,
    vehicleModel: data.occurrence_vehicle?.model,
    licensePlate: data.occurrence_vehicle?.license_plate,
    vehicleType: data.occurrence_vehicle?.vehicle_type,
    vehicleName: data.occurrence_vehicle?.name,
    year: data.occurrence_vehicle?.year,
    odometer: data.occurrence_vehicle?.odometer,
    hourmeter: data.occurrence_vehicle?.hour_meter,
    load: data.occurrence_vehicle?.payload_type,
    loadWeight: data.occurrence_vehicle?.maximum_payload,
    isCriticalLoad: data.occurrence_vehicle?.critical_payload,
    isUnitStopped: data.occurrence_vehicle?.stopped,

    // OCCURRENCE_DRIVER
    driverName: data.occurrence_driver?.name,
    driverLicense: data.occurrence_driver?.driver_license_number,
    driverPhone: data.occurrence_driver?.phone,

    // OCCURRENCE_DEALERSHIP
    dealershipDn: data.occurrence_dealership?.dn,
    dealershipName: data.occurrence_dealership?.name,
    dealershipPhone: data.occurrence_dealership?.cell_number,
    dealershipDemarcatedArea: data.occurrence_dealership?.area,

    // OCCURRENCE_PART_ORDER & OCCURRENCE_PARTS
    parts: data.occurrence_part_order?.map((part: any) => ({
      partNumber: part.part_number,
      quantity: part.quantity,
    })),

    // OCCURRENCE_MODULES
    dtcModules: data.occurrence_modules?.map((module: any) => ({
      module: module.name,
      spn: module.spn,
      fmi: module.fmi,
    })),

    // ETAPAS
    steps: data.occurrence_step?.map((step: any) => ({
      id: step.id_occurrence,
      step: step.id_step,
      report: step.report,
      observations: step.observation,
      checkInAt: step.dt_start ? new Date(step.dt_start) : undefined,
      checkOutAt: step.dt_end ? new Date(step.dt_end) : undefined,
      completionTime: step.completion_time ? step.completion_time.toString() : undefined,
      estimatedCompletionTime: step.estimated_time,
      latest: step.latest,
    })),

    // ACIONAMENTO
    activation: data.dispatch ? {
      expectedStartDate: data.dispatch.expected_start_date ? new Date(data.dispatch.expected_start_date) : undefined,
      expectedEndDate: data.dispatch.expected_end_date ? new Date(data.dispatch.expected_end_date) : undefined,
      dealership: {
        id: data.dispatch.dn,
        name: data.occurrence_dealership?.name,
        address: data.occurrence_dealership?.address,
      },
      vehicleLocation: {
        street: data.occurrence_vehicle?.street,
        neighbourhood: data.occurrence_vehicle?.neighbourhood,
        city: data.occurrence_vehicle?.city,
        state: data.occurrence_vehicle?.state,
        latitude: data.occurrence_vehicle?.latitude,
        longitude: data.occurrence_vehicle?.longitude,
      },
      status: data.dispatch.status,
    } : undefined,
  };
}