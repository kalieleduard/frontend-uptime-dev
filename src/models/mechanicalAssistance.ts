import { Asset } from "./asset";
import { Dealership } from "./dealership";
import { Driver } from "./driver";

export interface MechanicalAssistance {
  id: string;
  asset: Asset;
  priority?: string;
  customer: string;
  vehicleType?: string;
  contactType: string;
  country?: string;
  driver: Driver;
  hasLink?: boolean;
  origin?: string;
  subject?: string;
  occurrence?: string;
  customerRequest?: string;
  diagnosis?: string;
  partsCode?: string;
  solution?: string;
  dtc?: Dtc[];
  load?: string;
  loadWeight?: number;
  isCriticalLoad?: boolean;
  activation?: MechanicalAssistanceActivation;
}

export interface Dtc {
  module?: string;
  dtc?: string;
  fmi?: string;
}

export interface ActivationStep {
  step: string;
  date?: Date;
  responsible: string;
  done: boolean;
}

export interface ActivationHistoricLog {
  log: string,
  expectedDate: Date,
  expectedStart: Date,
  expectedEnd: Date,
  date: Date,
  responsible: string,
  done: boolean
}

export interface MechanicalAssistanceActivation {
  expectedStartDate: Date;
  expectedEndDate: Date;
  dealership: Dealership;
  asset: Asset;
  driver: Driver;
  vehicleLocation: string;
  status?: string;
  steps?: ActivationStep[];
  logs?: ActivationHistoricLog[];
}
