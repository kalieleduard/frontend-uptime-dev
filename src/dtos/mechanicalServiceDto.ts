import { MechanicalService, MechanicalServiceStep } from "../models/mechanicalService";
import { MechanicalAssistanceActivationDto } from "./mechanicalAssistanceDto";
import { formatMilisecondsInDaysHoursMinutes } from "../utils/dateUtils";

export const MechanicalServiceStepDto = (data: any): MechanicalServiceStep => {
  const checkInAt = data.checkHistory.length > 0 ? data.checkHistory[0].checkInAt : undefined;
  const checkOutAt = data.checkHistory.length > 0 ? data.checkHistory[data.checkHistory.length - 1].checkOutAt : undefined;
  const completionTime = checkOutAt ? data.checkHistory.reduce((acc: number, curr: any) => {
    return acc + (curr.checkOutAt.getTime() - curr.checkInAt.getTime());
  }, 0) : undefined;

  return {
    step: data.step,
    checkInAt: checkInAt,
    checkOutAt: checkOutAt,
    checkHistory: data.checkHistory,
    isCompleted: checkOutAt !== undefined && checkOutAt !== null,
    isInProgress: checkInAt !== undefined && checkInAt !== null && checkOutAt === undefined && checkOutAt !== null,
    estimatedCompletionTime: data.estimatedCompletionTime,
    completionTime: formatMilisecondsInDaysHoursMinutes(completionTime),
    observations: data.observations,
    report: data.report,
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
    dealershipDn: data.dn,
    dealershipUniqueId: data.cnpj,
    dealershipLocation: data.location,
    dealershipRepresentative: data.representative,
    dealershipRegional: data.regional,
    dealershipPhone: data.cellNumber,
    dealershipDemarcatedArea: data.demarcatedArea,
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
    load: data.cargo,
    loadWeight: data.cargoWeight,
    isCriticalLoad: data.isCriticalCargo,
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