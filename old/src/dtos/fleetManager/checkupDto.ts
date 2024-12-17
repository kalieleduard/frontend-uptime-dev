import { Checkup } from "../../models/fleetManager/checkup";

export const CheckupDto = (data: any): Checkup => {
    return {
        id: data.id,
        name: data.checkupType.name,
        description: data.desc,
        odometer: data.range.start,
        hourmeter: null,
        services: [
            // { description: 'Troca de óleo', isOilChange: true },
            // { description: 'Troca de flúido X', isOilChange: true },
            // { description: 'Troca de filtro de óleo', isOilChange: false },
            // { description: 'Troca de filtro de ar', isOilChange: false },
            // { description: 'Troca de filtro de combustível', isOilChange: false },
            // { description: 'Troca de filtro de cabine', isOilChange: false },
        ]
    };
}