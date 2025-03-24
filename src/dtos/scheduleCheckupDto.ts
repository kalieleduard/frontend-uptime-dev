import { ScheduleCheckup } from "../models/checkup";
import { CheckupDto } from "./checkupDto";

export const ScheduleCheckupDto = (data: any): ScheduleCheckup => {
    return {
        id: data.schedule?.id,
        checkup: CheckupDto({...data.checkup, odometer: data.schedule?.odometer}),
        odometer: data.schedule?.odometer,
        hourmeter: data.schedule?.hourmeter,
        os: '',
        date: data.maintenance?.statusId === 'FINISHED' ?
            data.maintenance?.checkoutDate && new Date(data.maintenance?.checkoutDate) :
            data.schedule?.scheduledDate && new Date(data.schedule.scheduledDate),
        status: data.schedule?.state,
        done: data.maintenance?.statusId === 'FINISHED',
        isSigned: true,
        canSchedule: data.canSchedule,
        maintenanceStatus: data.maintenance?.statusId,
    };
}