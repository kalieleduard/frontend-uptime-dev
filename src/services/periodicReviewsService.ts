import { Scheduling } from "../models/schedule";

export const isOverdueCheckup = (scheduling: Scheduling): boolean => {
    const today = new Date();
    const schedulingDate = scheduling.date;
    return !!schedulingDate && !(scheduling.maintenanceStatus && scheduling.maintenanceStatus === 'FINISHED') && schedulingDate < today;
}