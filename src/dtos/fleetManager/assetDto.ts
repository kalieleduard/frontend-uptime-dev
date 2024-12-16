import { Asset } from "../../models/fleetManager/asset";
import { AssetPlanDto } from "./assetPlanDto";
import { ScheduleCheckupDto } from "./scheduleCheckupDto";

export const AssetDto = (data: any): Asset => {
    return {
        id: data.vehicle.assetId,
        model: data.vehicle.vehicleModel,
        odometer: data.vehicle.odometer,
        plans: data.vehiclePlan.map(AssetPlanDto),
        volksTotalPlan: data.volksTotal,
        madeCheckups: data.madeCheckups.map(ScheduleCheckupDto),
        nextCheckups: data.nextCheckups.map(ScheduleCheckupDto),
    };
}