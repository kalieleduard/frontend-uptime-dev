import { Scheduling } from "./schedule";

export interface SummaryAsset {
  groupIds: string[];
  id: string;
  identification: string;
  name?: string;
  status?: any;
  type?: string;
}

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
  plans?: AssetPlan[];
  volksTotalPlan?: string;
  score?: number;
  group?: string;
  groupName?: string;
  groupIds?: string[];
  warrantyStatus?: string;
  status?: string;
  geoLocation?: AssetGeoLocation;
  campaigns?: VehicleCampaigns;
  tags?: string[];
  schedulings?: AssetSchedulings;
  type?: string;
  accountName?: string;
  accountAssetId?: string;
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

export interface AssetGeoLocation {
  lat: number;
  lng: number;
}

export interface AssetSchedulings {
  previous?: Scheduling[];
  next?: Scheduling[];
}

export interface AssetConnectStatus {
  assetId: string;
  connection: string;
}

export interface AssetPlanList {
  assetId: string;
  plan: AssetPlan[];
}

export interface AssetMetrics {
  assetId: string;
  odometer?: number;
  lastOdometerUpdate?: Date;
  hourmeter?: number;
  lastHourmeterUpdate?: Date;
}

export interface AssetModel {
  modelCode: string;
  segment?: string;
  description: string;
  modelId: string;
}

export interface MailaAsset {
  vehicleId: string;
  chassis: string;
  engineHours: string;
  lastUpdate: string;
}