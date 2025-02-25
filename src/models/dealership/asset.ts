import { ScheduleCheckup } from "./checkup";

export interface Asset {
  id: string;
  name: string;
  imageUrl: string;
  group: string;
  licensePlate: string;
  chassis: string;
  odometer: number;
  hourmeter: number;
  tags: string[];
  plans: AssetPlan[];
  volksTotalPlan?: string;
  madeCheckups: ScheduleCheckup[];
  previousCheckups: ScheduleCheckup[];
  nextCheckup?: ScheduleCheckup;
  nextCheckups: ScheduleCheckup[];
  model: string;
  year: number;
}

export interface BigTableAsset {
  id: string;
  name: string;
  model: string;
  chassis: string;
  year: number;
  licensePlate: string;
  odometer: number;
  hourmeter: number;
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
  groupIds: string[];
  chassis: string;
  assetSummary?: boolean;
}

export interface AssetGeoLocation {
  lat: number;
  lng: number;
}

export interface AssetSummary {
  id: string;
  name: string;
  type: string;
  groupIds: string[];
  chassis: string;
  assetSummary?: boolean;
}