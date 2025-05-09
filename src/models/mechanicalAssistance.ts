import { Asset } from "./asset";
import { Dealership } from "./dealership";
import { Driver } from "./driver";

export interface MechanicalAssistance {
  id?: string;
  asset?: Asset;
  driver: Driver;
  occurrence: MechanicalAssistanceOccurrence;
  priority: number;
  activation?: MechanicalAssistanceActivation;
  createdAt?: Date;
  scheduledBy?: string;
  warrantyStatus?: string;
  volksTotal?: string;
  occurType: string;
  code?: string;
}

interface MechanicalAssistanceOccurrence {
  customer: string;
  contactType: string;
  requestedCountry?: string;
  hasBound?: boolean;
  origin: string;
  subject: string;
  mainOccurrence: string;
  customerRequest: string;
  dtcs: MechanicalAssistanceDtc[];
  diagnosis: string;
  partsCode?: string;
  givenSolution?: string;
  load?: string;
  loadWeight: number;
  criticalLoad?: boolean;
  assistanceType?: string;
}

export interface MechanicalAssistanceDtc {
  module?: string;
  dtcName?: string;
  fmi?: string;
}

export interface MechanicalAssistanceActivation {
  expectedStartDate?: Date;
  expectedEndDate?: Date;
  dealership: Dealership;
  vehicleLocation: ActivationVehicleLocation;
  status?: string;
  steps?: ActivationStep[];
  logs?: ActivationHistoricLog[];
  refund?: ActivationRefund;
}

export interface ActivationStep {
  id?: string;
  step: string;
  date?: Date;
  responsible: string;
  done: boolean;
  isDefault?: boolean;
}

export interface ActivationHistoricLog {
  log: string;
  expectedDate: Date;
  expectedStart: Date;
  expectedEnd: Date;
  date: Date;
  responsible: string;
  done: boolean;
}

export interface ActivationVehicleLocation {
  street?: string;
  neighbourhood?: string;
  city?: string;
  state?: string;
  latitude?: number;
  longitude?: number;
}

export interface ActivationRefund {
  protocolNumber?: string;
  customer?: string;
  city?: string;
  state?: string;
  releasePayment?: string;
  paidBy?: string;
}
