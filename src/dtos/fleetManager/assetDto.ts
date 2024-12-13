import { Asset } from "../../models/fleetManager/asset";
import { ScheduleCheckupDto } from "./scheduleCheckupDto";

export const AssetDto = (data: any): Asset => {
    return {
        id: data.vehicle.assetId,
        model: data.vehicle.vehicleModel,
        madeCheckups: data.madeCheckups.map(ScheduleCheckupDto),
        nextCheckups: data.nextCheckups.map(ScheduleCheckupDto),
    };
}