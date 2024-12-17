import { Checkup } from "../../models/fleetManager/checkup";

export const CheckupDto = (data: any): Checkup => {
    return {
        id: data.id,
        name: data.checkupType.name,
        description: data.desc,
        odometer: data.range.start,
        hourmeter: null,
        services: data.checkupType.services,
    };
}