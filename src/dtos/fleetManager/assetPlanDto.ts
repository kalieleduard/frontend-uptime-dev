import { AssetPlan } from "../../models/fleetManager/asset";

export const AssetPlanDto = (data: any): AssetPlan => {
    return {
        id: data.productId,
        name: data.productName,
    };
}