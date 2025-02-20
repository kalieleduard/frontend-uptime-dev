import { SchedulingType } from "../../enums/dealership/taskType";
import { Asset } from "./asset";
import { Dealership } from "./dealership";
import { Driver } from "./driver";

export interface ScheduleCheckup {
  id: string;
  checkup: Checkup;
  odometer: number;
  hourmeter: number;
  os: string;
  date?: Date;
  done: boolean;
  status?: string;
  isSigned: boolean;
  scheduleMaintenanceInfo?: ScheduleMaintenanceInfo;
  canSchedule?: boolean;
}

export interface ScheduleMaintenanceInfo {
  id: string;
  state: string;
  hourmeter: number;
  scheduledDate: Date | null;
  odometer: number;
}

export interface Checkup {
  id: string;
  name: string;
  description: string;
  odometer: number;
  hourmeter: number | null;
  services: CheckupService[];
  aditionalServices?: CheckupAdicionalService[];
}

export interface CheckupService {
  name: string;
  items: string[];
}

export interface CheckupAdicionalService {
  id: string;
  name: string;
  price: number;
}

export interface Scheduling {
  type: SchedulingType;
  description: string;
  shortDescription: string;
  asset: Asset;
  driver: Driver;
  scheduleTime: Date;
  services: CheckupService[];
  otherServices?: string[];
  observation: string;
  comments?: string;
  consultant: string;
  dealership: Dealership;
  totalPrice: string;
  campaigns?: any[];
  scheduledBy?: string;
}
