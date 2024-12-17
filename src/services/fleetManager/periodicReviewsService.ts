import { CheckupService, ScheduleCheckup } from "../../models/fleetManager/checkup";

export const isOverdueCheckup = (scheduleCheckup: ScheduleCheckup): boolean => {
    const today = new Date();
    const checkupDate = scheduleCheckup.date;
    return !!checkupDate && !scheduleCheckup.done && checkupDate < today;
}

export const scheduleCheckupsHasOilChange = (scheduleCheckups: ScheduleCheckup[]): boolean => {
    return scheduleCheckups.some((scheduleCheckup) => 
        checkupServicesHasOilChange(scheduleCheckup.checkup.services)
    );
}

export const checkupServicesHasOilChange = (checkupServices: CheckupService[]): boolean => {
    return checkupServices.some((service) => service.isOilChange);
}