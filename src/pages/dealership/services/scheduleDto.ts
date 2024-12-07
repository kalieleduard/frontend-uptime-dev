import { DaySchedule } from "../models/schedule";

export const dayScheduleDto = (data: any): DaySchedule => {
    return {
        date: new Date(data.date),
        tasks: data.tasks.map((task: any) => ({
            type: task.type,
            asset: task.asset,
            scheduleTime: new Date(task.scheduleTime),
            description: task.description
        }))
    };
}