import { Asset } from "../../models/fleetManager/asset";
import { BigNumber } from "../../models/fleetManager/bigNumbers";

export const BigNumberDto = (data: any, assets: Asset[]): BigNumber => {
    // TODO: integrate with the backend
    
    const checkupScheduleInfo = (asset: Asset) => asset.nextCheckups[0];

    const rioPlans = data.vehiclePlans
        .map((item: any) => {
            return {
                amount: assets.reduce((acc, asset) => acc += asset.plans?.filter(plan => plan.id === item.productId).length ? 1 : 0, 0),
                productId: item.productId,
                productName: item.productName,
            };
        })
        .filter((item: any) => item.amount > 0);

    return {
        maintenance: {
            toSchedule: assets.reduce((acc, asset) => acc += (checkupScheduleInfo(asset)?.date == null ? 1 : 0), 0),
            overdue: assets.reduce((acc, asset) => acc += ((checkupScheduleInfo(asset)?.date != null) && (checkupScheduleInfo(asset)?.date! < new Date()) && checkupScheduleInfo(asset)?.status !== "Em manutenção" ? 1 : 0), 0),
            scheduled: assets.reduce((acc, asset) => acc += ((checkupScheduleInfo(asset)?.date != null) && checkupScheduleInfo(asset)?.status !== "Em manutenção" ? 1 : 0), 0),
            underMaintenance: assets.reduce((acc, asset) => acc += (checkupScheduleInfo(asset)?.status === "Em manutenção" ? 1 : 0), 0),
        },
        rioPlans,
        withoutRioPlan: assets.length - (rioPlans.reduce((acc: number, plan: any) => acc += plan.amount, 0)),
        volksTotal: {
            volksTotal: assets.filter(asset => asset.volksTotalPlan !== '').length,
            withoutVolksTotal: assets.filter(asset => asset.volksTotalPlan === '').length,
            prev: assets.reduce((acc, asset) => acc += asset.volksTotalPlan === 'Prev' ? 1 : 0, 0),
            max: assets.reduce((acc, asset) => acc += asset.volksTotalPlan === 'Max' ? 1 : 0, 0),
            plus: assets.reduce((acc, asset) => acc += asset.volksTotalPlan === 'Plus' ? 1 : 0, 0),
        },
    };
}