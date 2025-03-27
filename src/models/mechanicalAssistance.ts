import { Asset } from "./asset";
import { Dealership } from "./dealership";
import { Driver } from "./driver";

export interface MechanicalAssistance {
  id?: string;
  assetId?: string;
  chassis: string;
  vehicle: MechanicalAssistanceVehicle;
  driver: MechanicalAssistanceDriver;
  occurrence: MechanicalAssistanceOccurrence;
  priority: number;
  activation?: MechanicalAssistanceActivation;
}

interface MechanicalAssistanceVehicle {
  name?: string;
  plans?: any[];
  group?: string;
  customer: string;
  vehicleType?: string;
  contactType: string;
  requestedCountry?: string;
  vehiclePlate?: string;
  vehicleModel?: string;
  vehicleYear?: number;
  odometer?: number;
  hourMeter?: number;
  lat?: number,
  lng?: number,
}

interface MechanicalAssistanceDriver {
  name?: string;
  cnh?: string;
  email?: string;
  phone?: string;
}

interface MechanicalAssistanceOccurrence {
  hasBound?: boolean,
  origin: string,
  subject: string,
  mainOccurrence: string,
  customerRequest: string,
  dtcs: MechanicalAssistanceDtc[],
  diagnosis: string,
  partsCode?: string,
  givenSolution?: string,
  load?: string,
  loadWeight: number,
  criticalLoad?: boolean
}

export interface MechanicalAssistanceDtc {
  module?: string;
  dtcName?: string;
  fmi?: string;
}

export interface MechanicalAssistanceActivation {
  expectedStartDate: Date;
  expectedEndDate: Date;
  dealership: Dealership;
  vehicleLocation: ActivationVehicleLocation;
  status?: string;
  steps?: ActivationStep[];
  logs?: ActivationHistoricLog[];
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

interface ActivationVehicleLocation {
  street?: string;
  neighbourhood?: string;
  city?: string;
  state?: string;
  latitude?: number;
  longitude?: number;
}