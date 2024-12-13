import { ScheduleCheckup } from "../../models/fleetManager/checkup";

export const isOverdueCheckup = (scheduleCheckup: ScheduleCheckup): boolean => {
    const today = new Date();
    const checkupDate = scheduleCheckup.date;
    return !scheduleCheckup.done && checkupDate < today;
}