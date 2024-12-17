import { BigNumber } from "../../models/fleetManager/bigNumbers";

export const BigNumberDto = (data: any, assetsLength: number): BigNumber => {
    return {
        maintenance: {
            toSchedule: data.maintenance.toSchedule,
            overdue: data.maintenance.expired,
            scheduled: data.maintenance.scheduled,
            underMaintenance: data.maintenance.underMaintenance,
        },
        rioPlans: data.vehiclePlans.map((item: any) => {
            return {
                amount: item.amount,
                productId: item.productId,
                productName: item.productName,
            };
        }),
        withoutRioPlan: assetsLength - data.vehiclePlans.length,
        volksTotal: {
            volksTotal: data.volksTotal.volksTotal,
            withoutVolksTotal: data.volksTotal.noVolksTotal,
            prev: data.volksTotal.prev,
            max: data.volksTotal.max,
            plus: data.volksTotal.plus,
        },
    };
}