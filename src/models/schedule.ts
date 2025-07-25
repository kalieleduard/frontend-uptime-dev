import { Asset } from "./asset";
import { Checkup } from "./checkup";
import { Dealership } from "./dealership";
import { Driver } from "./driver";
import { ServiceBaySchedule } from "./serviceBay";

export interface Scheduling {
  id: string;
  scheduleNumber?: string;
  date: Date;
  asset?: Asset;
  driver?: Driver;
  otherServices?: string[];
  observation?: string;
  comments?: string;
  consultant?: string;
  dealership?: Dealership;
  totalPrice?: string;
  campaigns?: any[];
  scheduledBy?: string;
  maintenanceStatus?: string;
  occurrenceId?: string;
  serviceBaySchedule?: ServiceBaySchedule;
  checkup?: Checkup;
  odometer?: number;
  hourmeter?: number;
  os?: string;
  isFinished?: boolean;
  criticality?: number;
  accountName?: string;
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
