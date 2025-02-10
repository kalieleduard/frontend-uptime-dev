export interface BigNumber {
    rioPlans: BigNumberRioPlan[],
    withRioPlan: number,
    withoutRioPlan: number,
    volksTotal: BigNumberVolksTotal,
}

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