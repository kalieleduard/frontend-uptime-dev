import { ScheduleCheckup } from "./checkup";

export interface Asset {
    id: string;
    model: string;
    madeCheckups: ScheduleCheckup[];
    nextCheckups: ScheduleCheckup[];
}