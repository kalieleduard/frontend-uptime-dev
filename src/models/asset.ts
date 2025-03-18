import { ScheduleCheckup } from "./checkup";

export interface Asset {
  id: string;
  name: string;
  model: string;
  chassis: string;
  year: number;
  licensePlate: string;
  odometer: number;
  lastOdometerUpdate?: Date;
  hourmeter: number;
  lastHourmeterUpdate?: Date;
  plans: AssetPlan[];
  volksTotalPlan?: string;
  madeCheckups: ScheduleCheckup[];
  previousCheckups: ScheduleCheckup[];
  madeOilChangeCheckups?: ScheduleCheckup[];
  lastCheckup?: ScheduleCheckup;
  nextCheckups: ScheduleCheckup[];
  nextOilChangeCheckups?: ScheduleCheckup[];
  nextCheckup?: ScheduleCheckup;
  checkupActions?: number;
  score?: number;
  group?: string;
  groupName?: string;
  groups?: string[];
  warrantyStatus?: string;
  status?: string;
  geoLocation?: AssetGeoLocation;
  campaigns?: VehicleCampaigns;
  tags?: string[];
  vehicleMetric: any;
}

export interface MetricDates {
  hourMeter: string;
  odometer: string;
}
export interface VehicleCampaigns {
  list: CampaignsDetails[];
  number: number;
}

export interface CampaignsDetails {
  number: string;
  name: string;
  validityFrom: string;
  validityUntil: string;
  classification: string;
  averagePrice: number;
  campaignYear: string;
  campaignStatus: string;
  dn: string;
  vehicle: string;
  repairDate: any;
  repairStatus: string;
}

export interface AssetPlan {
  id: string;
  name: string;
}

export interface AssetGroup {
  id: string;
  name: string;
}

export interface AssetSummary {
  id: string;
  name: string;
  type: string;
  groupIds: string[];
  chassis: string;
  assetSummary?: boolean;
}

export interface AssetGeoLocation {
  lat: number;
  lng: number;
}

export interface UptimeAsset {
  chassis: string;
  odometer?: number;
  hourmeter?: number;
  lastOdometerUpdate?: Date;
  lastHourmeterUpdate?: Date;
}
