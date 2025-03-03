import { ScheduleCheckup } from "../../models/checkup";

export const isOverdueCheckup = (scheduleCheckup: ScheduleCheckup): boolean => {
    const today = new Date();
    const checkupDate = scheduleCheckup.date;
    return !!checkupDate && !scheduleCheckup.done && checkupDate < today;
}