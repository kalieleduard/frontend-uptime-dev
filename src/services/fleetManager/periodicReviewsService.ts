import { ScheduleCheckup } from "../../models/fleetManager/checkup";

export const getPreviousScheduledCheckups = (
    scheduleCheckups: ScheduleCheckup[]
): ScheduleCheckup[] => {
    return scheduleCheckups
        .filter((scheduleCheckup: ScheduleCheckup) => 
            scheduleCheckup.date < new Date()
        );
}

export const getNextScheduledCheckups = (
    scheduleCheckups: ScheduleCheckup[]
): ScheduleCheckup[] => {
    return scheduleCheckups
        .filter((scheduleCheckup: ScheduleCheckup) => 
            scheduleCheckup.date > new Date()
        );
}