export interface Checkup {
  id: string;
  name: string;
  description: string;
  odometer: number;
  hourmeter: number | null;
  services: CheckupService[];
  aditionalServices?: CheckupAdicionalService[];
  parts?: CheckupPart[];
  type?: string;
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

export interface MaintenancePart {
  code: string;
  description: string;
  model: string;
}