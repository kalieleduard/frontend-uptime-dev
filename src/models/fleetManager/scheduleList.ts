export interface MainSchedule {
  id: string;
  schedule: Schedule;
  vehicleSchedule: VehicleSchedule;
  checkup: Checkup;
  campaign: any;
  consultant: Consultant;
  createdBy: string;
  scheduledBy?: string;
}

export interface Schedule {
  id: string;
  booking: string;
  state: string;
  scheduledDate: string;
  createdDate: string;
  sourceAccountId: string;
  sourceUserId: string;
  destinationAccountId: string;
  destinationUserId: string;
  stateHistory: StateHistory[];
}

export interface StateHistory {
  state: string;
  date: string;
  scheduleDate: string;
}

export interface VehicleSchedule {
  vehicle: Vehicle;
  driver: Driver;
  generalObservations: string;
  comments: string;
  dealership: Dealership;
  otherServices: OtherServices;
  maintenanceStatusId: string;
  plans: any[];
}

export interface Vehicle {
  assetId: string;
  chassis: string;
  plate: string;
  vehicleModel: string;
  vehicleYear: number;
  odometer: number;
  hourMeter: number;
  vehicleGroup: string;
  groups: any[];
  name: string;
}

export interface Driver {
  name: string;
  cnh: string;
  email: string;
  phone: string;
}

export interface Dealership {
  id: string;
  fantasyName: string;
  state: string;
  city: string;
  website: string;
  whatsapp: string;
  cep: string;
  telephone: string;
  address: string;
  instagram: string;
  neighborhood: string;
  latitude: number;
  longitude: number;
}

export interface OtherServices {
  services: Service[];
  total: string;
}

export interface Service {
  id: string;
  name: string;
  price: string;
}

export interface Checkup {
  id: string;
  desc: string;
  checkupType: CheckupType;
  compls: any[];
  range: Range;
  isOilCheckup: boolean;
  complsOil: any[];
}

export interface CheckupType {
  id: string;
  name: string;
  services: Service2[];
}

export interface Service2 {
  name: string;
  items: string[];
}

export interface Range {
  start: number;
  end: number;
}

export interface Consultant {
  id: string;
  accountId: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  groupIds: any[];
}
