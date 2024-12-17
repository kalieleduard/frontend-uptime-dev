import { DaySchedule } from "../../models/dealership/schedule";
import { SchedulingDto } from "./schedulingDto";

export const dayScheduleDto = (data: any): DaySchedule => {
    return {
        date: new Date(data.date),
        schedulings: data.schedulings.map(SchedulingDto)
    };
}