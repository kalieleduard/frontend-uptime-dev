import { ScheduleCheckup } from "./checkup";

export interface Asset {
    id: string;
    model: string;
    odometer: number;
    plans: AssetPlan[];
    volksTotalPlan?: string;
    madeCheckups: ScheduleCheckup[];
    nextCheckups: ScheduleCheckup[];
}

export interface AssetPlan {
    id: string;
    name: string;
}