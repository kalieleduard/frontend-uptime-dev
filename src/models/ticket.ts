import {
  MaintenanceMonitoringStatusEnum,
  MaintenanceMonitoringStepsEnum,
} from "../enums/maintenanceMonitoring";

export interface MaintenanceMonitoringTimelineStep {
  step: MaintenanceMonitoringStepsEnum;
  estimatedTime: number;
  date?: Date;
  time?: number;
  status: MaintenanceMonitoringStatusEnum;
}

export interface TicketRequest {
  schedulingId: string;
  checkIn?: Date;
  checkOut?: Date;
  checkupChecklist?: ICheckupChecklist[];
}

export interface TicketScreening {
  dealership?: string;
  corporateTaxId?: string;
  location?: string;
  agentName?: string;
  checkIn?: Date;
  checkOut?: Date;
  checkInDriverLocation?: string;
  serviceOrder?: string;
  serviceOrderDate?: Date;
  failIndication?: string;
  failCode?: string;
  diagnosisTool?: string;
  diagnosisReport?: string;
  troubleshootingDoc?: string;
  estimatedTimeTroubleshooting?: string;
  estimatedTimeBoxEntry?: string;
  estimatedTimeRepair?: string;
  report?: string;
  criticality?: number;
}

export interface TicketRepair {
  checkIn?: Date;
  checkOut?: Date;
  repairDate?: Date;
  awaitingParts?: string;
  estimatedTime?: string;
  estimatedTroubleshooting?: string;
  report?: string;
}

export interface IChecklistItem {
  id: string;
  name: string;
  ok: boolean;
}
export interface ICheckupChecklist {
  name: string;
  items: IChecklistItem[];
}

export interface TicketInspection {
  checkIn?: Date;
  checkOut?: Date;
  serviceValidation?: boolean;
  estimatedTime?: string;
  report?: string;
}

export interface TicketRelease {
  checkIn?: Date;
  checkOut?: Date;
  serviceOrder?: string;
  estimatedTime?: string;
  report?: string;
}

export interface TicketAsset {
  name: string;
  chassis: string;
}

export interface Ticket {
  id?: string;
  maintenanceScheduleId?: string;
  scheduleDate?: Date;
  hasReview?: boolean;
  step?: MaintenanceMonitoringStepsEnum;
  timeline?: MaintenanceMonitoringTimelineStep[];
  request?: TicketRequest;
  screening?: TicketScreening;
  repair?: TicketRepair;
  inspection?: TicketInspection;
  release?: TicketRelease;
  status?: string;
  asset?: TicketAsset;
}
