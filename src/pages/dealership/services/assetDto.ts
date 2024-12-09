import { Asset } from "../models/asset";

export const assetDto = (data: any): Asset => {
    return {
        id: data.id,
        name: data.name,
        imageUrl: data.imageUrl,
        group: data.group,
        licensePlate: data.licensePlate,
        chassis: data.chassis,
        odometer: data.odometer,
        hourmeter: data.hourmeter,
        tags: data.tags
    };
}