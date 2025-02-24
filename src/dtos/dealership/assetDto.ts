import { Asset, BigTableAsset, AssetSummary } from "../../models/dealership/asset";
import { AssetPlanDto } from "./assetPlanDto";
import { ScheduleCheckupDto } from "./scheduleCheckupDto";

export const assetDto = (data: any): Asset => {
  return {
    id: data.assetId,
    name: data.name || data.vehicleModel,
    imageUrl: data.imageUrl,
    group: data.vehicleGroup,
    licensePlate: data.plate,
    chassis: data.chassis,
    odometer: data.odometer,
    hourmeter: data.hourMeter,
    tags: data.tags,
    model: data.vehicleModel,
    plans: data.plans,
    madeCheckups: [],
    nextCheckups: [data.checkup],
    previousCheckups: [],
    nextCheckup: {
      id: data.checkup.checkupType.id,
      checkup: {
        id: data.checkup.checkupType.id,
        name: data.checkup.checkupType.name,
        description: "",
        odometer: data.checkup.range.start,
        hourmeter: 0,
        services: data.checkup.checkupType.services,
        aditionalServices: data.vehicleSchedule.otherServices.services.map(
          (service: any) => {
            return {
              ...service,
              price: parseFloat(
                service.price
                  .replace("R$", "")
                  .replace(".", "")
                  .replace(",", ".")
                  .trim()
              ),
            };
          }
        ),
      },
      odometer: data.checkup.range.start,
      hourmeter: 0,
      os: "",
      date: new Date(data.schedule.scheduledDate),
      done: false,
      status: data.schedule.state,
      isSigned: false,
    },
    year: data.vehicleYear,
  };
};

export const BigTableAssetDto = (data: any): BigTableAsset => {
  return {
    id: data.vehicle.assetId,
    name: data.vehicle.name,
    model: data.vehicle.vehicleModel,
    chassis: data.vehicle.chassis,
    odometer: data.vehicle.odometer,
    hourmeter: data.vehicle.hourMeter,
    year: data.vehicle.vehicleYear,
    licensePlate: data.vehicle.plate,
    plans: data.vehiclePlan.map(AssetPlanDto),
    volksTotalPlan: data.volksTotal,
    madeCheckups: data.madeCheckups?.map(ScheduleCheckupDto) ?? [],
    previousCheckups: data.previousCheckups?.map(ScheduleCheckupDto) ?? [],
    madeOilChangeCheckups: data.madeOilCheckups?.map(ScheduleCheckupDto) ?? [],
    lastCheckup: data.lastVehicleCheckup
      ? ScheduleCheckupDto(data.lastVehicleCheckup)
      : undefined,
    nextCheckups: data.nextCheckups?.map(ScheduleCheckupDto) ?? [],
    nextOilChangeCheckups: data.nextOilCheckups?.map(ScheduleCheckupDto) ?? [],
    nextCheckup: data.nextVehicleCheckup
      ? ScheduleCheckupDto({
          ...data.nextVehicleCheckup,
          scheduleMaintenanceInfo: data.nextVehicleCheckup.schedule,
        })
      : undefined,
    checkupActions: data.autoWorkshopActivitiesAmount ?? 0,
    score: data.vehicleScore ?? "-",
    groupName: data.vehicle.vehicleGroup,
    groups: data.groups,
    warrantyStatus: data.warrantyStatus,
    status: data.status,
    geoLocation: data.geoLocation,
    campaigns: data.campaigns,
  };
};

export const AssetSummaryDto = (data: any): AssetSummary => {
  return {
    id: data.id,
    name: data.name,
    type: data.type,
    groupIds: data.groupIds,
    chassis: data.identification,
    assetSummary: true,
  };
};
