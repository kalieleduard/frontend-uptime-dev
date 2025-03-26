import { ActivationHistoricLog, ActivationStep, MechanicalAssistance } from "../models/mechanicalAssistance";
import { AssetDto } from "./assetDto";
import { dealershipDto } from "./dealershipDto";
import { driverDto } from "./driverDto";

export const MechanicalAssistanceDto = (data: any): MechanicalAssistance => {
  return {
    id: data.id,
    asset: AssetDto(data.asset),
    priority: data.priority,
    customer: data.customer,
    vehicleType: data.vehicleType,
    contactType: data.contactType,
    country: data.country,
    driver: driverDto(data.driver),
    hasLink: data.hasLink,
    origin: data.origin,
    subject: data.subject,
    occurrence: data.occurrence,
    customerRequest: data.customerRequest,
    diagnosis: data.diagnosis,
    partsCode: data.partsCode,
    solution: data.solution,
    dtc: data.dtc,
    load: data.load,
    loadWeight: data.loadWeight,
    isCriticalLoad: data.isCriticalLoad,
    activation: {
      expectedStartDate: new Date(data.activation.expectedStartDate),
      expectedEndDate: new Date(data.activation.expectedEndDate),
      dealership: dealershipDto(data.activation.dealership),
      asset: AssetDto(data.asset),
      driver: driverDto(data.driver),
      vehicleLocation: data.activation.vehicleLocation,
      status: data.activation.status,
      steps: data.activation.steps.map(StepDto),
      logs: data.activation.logs.map(HistoricLogDto),
    },
  };
};

export const StepDto = (data: any): ActivationStep => {
  return {
    step: data.step,
    date: data.date ? new Date(data.date) : undefined,
    responsible: data.responsible,
    done: data.done,
  };
}

export const HistoricLogDto = (data: any): ActivationHistoricLog => {
  return {
    log: data.log,
    expectedDate: new Date(data.expectedDate),
    expectedStart: new Date(data.expectedStart),
    expectedEnd: new Date(data.expectedEnd),
    date: new Date(data.date),
    responsible: data.responsible,
    done: data.done,
  };
}
