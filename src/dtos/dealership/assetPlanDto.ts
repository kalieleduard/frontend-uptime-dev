import { AssetPlan } from "../../models/dealership/asset";

export const AssetPlanDto = (data: any): AssetPlan => {
    return {
        id: data.productId,
        name: data.productName,
    };
}