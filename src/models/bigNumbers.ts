// export interface BigNumber {
//     rioPlans: BigNumberRioPlan[],
//     withRioPlan: number,
//     withoutRioPlan: number,
//     volksTotal: BigNumberVolksTotal,
// }

export interface BigNumberRioPlan {
    amount: number;
    productId: string;
    productName: string;
}

export interface BigNumberVolksTotal {
    volksTotal: number;
    withoutVolksTotal: number;
    prev: number;
    max: number;
    plus: number;
}

export interface BigNumber {
    maintenance?: BigNumberMaintenance,
    rioPlans: BigNumberRioPlan[],
    withRioPlan: number,
    withoutRioPlan: number,
    volksTotal: BigNumberVolksTotal,
}

export interface BigNumberMaintenance {
    toSchedule: number;
    overdue: number;
    scheduled: number; 
    underMaintenance: number;
}