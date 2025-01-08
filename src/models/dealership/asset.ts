import { ScheduleCheckup } from "../fleetManager/checkup";

export interface Asset {
    id: string;
    name: string;
    imageUrl: string;
    group: string;
    licensePlate: string;
    chassis: string;
    odometer: number;
    hourmeter: number;
    tags: string[];
    plans: AssetPlan[];
    volksTotalPlan?: string;
    madeCheckups: ScheduleCheckup[];
    nextCheckup?: ScheduleCheckup;
    nextCheckups: ScheduleCheckup[];
    model: string;
    year: number;


}

export interface AssetPlan {
    id: string;
    name: string;
}