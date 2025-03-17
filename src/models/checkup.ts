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
  schedule?: CheckupSchedule;
  canSchedule?: boolean;
  maintenanceStatus?: string;
}

export interface CheckupSchedule {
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
  parts?: CheckupPart[];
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

export interface CheckupPart {
  code: string;
  description: string;
  qtd: number;
}
