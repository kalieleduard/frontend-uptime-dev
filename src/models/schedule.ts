import { SchedulingType } from "../enums/taskType";
import { Asset } from "./asset";
import { CheckupPart } from "./checkup";
import { Dealership } from "./dealership";
import { Driver } from "./driver";

export interface Scheduling {
  id: string;
  type: SchedulingType;
  description: string;
  shortDescription: string;
  asset: Asset;
  driver: Driver;
  scheduleTime: Date;
  services: CheckupService[];
  otherServices?: string[];
  parts?: CheckupPart[];
  observation: string;
  comments?: string;
  consultant: string;
  dealership: Dealership;
  totalPrice: string;
  campaigns?: any[];
  scheduledBy: string;
  maintenanceStatus?: string;
}

export interface DaySchedule {
  date: Date;
  schedulings: Scheduling[];
}

export interface WeekSchedule {
  firstWeekDay: Date;
  lastWeekDay: Date;
  days: DaySchedule[];
}

export interface CheckupService {
  name: string;
  items: string[];
}
