import { Asset } from "../../models/fleetManager/asset";
import { ScheduleCheckupDto } from "./scheduleCheckupDto";

export const AssetDto = (data: any): Asset => {
    return {
        id: data.vehicle.assetId,
        model: data.vehicle.vehicleModel,
        checkups: data.checkups.map(ScheduleCheckupDto),
    };
}