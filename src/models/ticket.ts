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
  checkupChecklist?: CheckupChecklist[];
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

export interface ChecklistItem {
  id: string;
  name: string;
  ok: boolean;
}
export interface CheckupChecklist {
  name: string;
  items: ChecklistItem[];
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
  schedulingId?: string;
  schedulingDate?: Date;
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
  criticality?: number;
}
